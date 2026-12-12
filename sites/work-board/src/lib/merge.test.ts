import assert from "node:assert/strict";
import test from "node:test";
import portfolio from "../data/portfolio.json" with { type: "json" };
import type { Portfolio, Project } from "../data/types";
import type { NormalizedDeployment } from "./deployments";
import { buildFeed, describeSources } from "./merge";
import type { PullFetch, RegistryFetch, VercelFetch } from "./sources";

const offRegistry: RegistryFetch = { status: "off" };
const offVercel: VercelFetch = { status: "off" };
const offPulls: PullFetch = { status: "off" };

function project(partial: Partial<Project> & Pick<Project, "id" | "name">): Project {
  return {
    scope: "public",
    status: "live",
    phase: null,
    vercelProject: partial.id,
    repo: null,
    code: null,
    liveUrl: null,
    customDomain: null,
    staleUrl: null,
    previewUrl: null,
    prUrl: null,
    previewNote: null,
    owner: null,
    attention: null,
    happening: "Snapshot note.",
    ...partial,
  };
}

function snapshot(projects: Project[], domains: Portfolio["domains"] = []): Portfolio {
  return {
    updated: "2026-12-12",
    source: "test",
    godaddy_ui_count: 0,
    godaddy_scraped_unique: 0,
    inventory_total: domains.length,
    godaddy_alert: "",
    projects,
    domains,
  };
}

function deployment(partial: Partial<NormalizedDeployment> & Pick<NormalizedDeployment, "id" | "target" | "created">): NormalizedDeployment {
  return {
    projectId: "prj_1",
    projectName: "ethique-web-studio",
    url: "https://ethique-web-studio.vercel.app",
    state: "READY",
    commitSha: "abcdef1234567890",
    branch: "main",
    prNumber: null,
    org: "ethiquerealtytech-collab",
    repo: "ethique-web-studio",
    ...partial,
  };
}

test("snapshot mode does not call out and keeps the local preview", () => {
  const feed = buildFeed({
    snapshot: snapshot([
      project({
        id: "work-board",
        name: "Dholera Work Board",
        previewUrl: "https://work-board-preview.vercel.app",
        prUrl: "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/9",
      }),
    ]),
    registry: offRegistry,
    vercel: offVercel,
    pulls: offPulls,
    tokens: { github: false, vercel: false },
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
  assert.equal(feed.mode, "snapshot");
  assert.equal(
    feed.sourceLabel,
    "Snapshot mode. Add VERCEL_API_TOKEN and GITHUB_TOKEN in Vercel env vars for the live feed.",
  );
  assert.equal(feed.previews.length, 1);
  assert.equal(feed.previews[0]?.source, "snapshot");
  assert.equal(feed.generatedAtIst, "12 Dec 2026, 16:00 IST");
});

test("registry phase and owner overlay the snapshot, and a new site is added", () => {
  const feed = buildFeed({
    snapshot: snapshot([
      project({
        id: "ethique-web-studio",
        name: "Ethique Realty",
        phase: 5,
        liveUrl: "https://ethiquerealty.com",
        attention: "check",
      }),
    ]),
    registry: {
      status: "ok",
      warnings: [],
      bots: [{ id: "websites-status", name: "Websites status", ownedPhases: [4] }],
      sites: [
        {
          id: "ethiquerealty-com",
          phase: 4,
          primaryDomain: "ethiquerealty.com",
          dnsStatus: "live",
          repoName: "ethique-web-studio",
          repoPath: "sites/ethique-realty",
          vercelProject: "ethique-web-studio",
          productionUrl: "https://ethiquerealty.com",
          latestPreviewUrl: null,
          vercelStatus: "READY",
          ownerHuman: "sunil",
          notes: "Canonical note.",
        },
        {
          id: "new-site",
          phase: 2,
          primaryDomain: "example.com",
          dnsStatus: "drift",
          repoName: "swan-engine",
          repoPath: "gaia-sites/example",
          vercelProject: "example-project",
          productionUrl: "https://example.vercel.app",
          latestPreviewUrl: null,
          vercelStatus: "READY",
          ownerHuman: "Sunil",
          notes: null,
        },
      ],
    },
    vercel: offVercel,
    pulls: offPulls,
    tokens: { github: true, vercel: false },
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
  const ethique = feed.projects.find((item) => item.id === "ethique-web-studio");
  assert.equal(ethique?.phase, 4);
  assert.equal(ethique?.code, "sites/ethique-realty");
  assert.equal(ethique?.owner, null);
  assert.equal(ethique?.attention, "check");
  assert.equal(ethique?.happening, "Snapshot note.");
  const added = feed.projects.find((item) => item.id === "example-project");
  assert.equal(added?.status, "drift");
  assert.equal(added?.attention, "dns");
  assert.equal(added?.owner, "Sunil");
  assert.equal(feed.bots[0]?.name, "Websites status");
  assert.equal(feed.mode, "live");
  assert.match(feed.sourceLabel, /^Live: GitHub/);
});

test("latest production deploy wins, including an error", () => {
  const feed = buildFeed({
    snapshot: snapshot([project({ id: "ethique-web-studio", name: "Ethique Realty", liveUrl: "https://ethiquerealty.com" })]),
    registry: offRegistry,
    vercel: {
      status: "ok",
      warnings: [],
      projects: [{ id: "prj_1", name: "ethique-web-studio" }],
      deployments: [
        deployment({ id: "old", target: "production", created: 1_000, state: "READY", commitSha: "111111111111" }),
        deployment({
          id: "new",
          target: "production",
          created: Date.UTC(2026, 11, 12, 10, 30, 0),
          state: "ERROR",
          commitSha: "222222222222",
          url: "https://ethique-web-studio-new.vercel.app",
        }),
        deployment({
          id: "preview",
          target: "preview",
          created: 3_000,
          state: "READY",
          branch: "design/site",
          prNumber: 12,
          url: "https://ethique-preview.vercel.app",
        }),
        deployment({ id: "canceled", target: "preview", created: 4_000, state: "CANCELED" }),
      ],
    },
    pulls: {
      status: "ok",
      warnings: [],
      filesByPull: new Map([["ethique-web-studio#12", ["sites/ethique-realty/page.tsx"]]]),
      pulls: [
        {
          repo: "ethique-web-studio",
          number: 12,
          title: "Polish the home page",
          url: "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/12",
          branch: "design/site",
          updatedAt: null,
        },
      ],
    },
    tokens: { github: true, vercel: true },
    now: Date.UTC(2026, 11, 12, 11, 0, 0),
  });
  const row = feed.projects[0];
  assert.equal(row?.production?.state, "ERROR");
  assert.equal(row?.production?.commitShort, "2222222");
  assert.equal(row?.production?.deployedAtIst, "12 Dec 2026, 16:00 IST");
  assert.equal(row?.liveUrl, "https://ethiquerealty.com");
  assert.equal(feed.previews.length, 1);
  assert.equal(feed.previews[0]?.url, "https://ethique-preview.vercel.app");
  assert.equal(feed.previews[0]?.prUrl, "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/12");
  assert.equal(row?.pullRequests[0]?.number, 12);
  assert.equal(feed.mode, "live");
  assert.equal(feed.sourceLabel, "Live: Vercel + GitHub");
  assert.equal(feed.attention.some((item) => item.kind === "deploy" || item.detail.includes("Production deploy failed")), true);
});

test("a pull request in a shared repo links only to the matching path", () => {
  const feed = buildFeed({
    snapshot: snapshot([
      project({ id: "ethique-web-studio", name: "Ethique Realty", repo: "ethique-web-studio", code: "sites/ethique-realty" }),
      project({ id: "work-board", name: "Dholera Work Board", repo: "ethique-web-studio", code: "sites/work-board", scope: "internal" }),
    ]),
    registry: offRegistry,
    vercel: offVercel,
    pulls: {
      status: "ok",
      warnings: [],
      filesByPull: new Map([["ethique-web-studio#4", ["sites/work-board/src/app/page.tsx"]]]),
      pulls: [
        {
          repo: "ethique-web-studio",
          number: 4,
          title: "Live feed",
          url: "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/4",
          branch: "cursor/live-feed",
          updatedAt: null,
        },
      ],
    },
    tokens: { github: true, vercel: false },
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
  assert.equal(feed.projects[0]?.pullRequests.length, 0);
  assert.equal(feed.projects[1]?.pullRequests.length, 1);
  assert.equal(feed.unassignedPulls.length, 0);
});

test("an unknown Vercel project is listed for a check", () => {
  const feed = buildFeed({
    snapshot: snapshot([]),
    registry: offRegistry,
    vercel: {
      status: "ok",
      warnings: [],
      projects: [{ id: "prj_new", name: "unexpected-app" }],
      deployments: [],
    },
    pulls: offPulls,
    tokens: { github: false, vercel: true },
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
  assert.equal(feed.projects[0]?.attention, "check");
  assert.equal(feed.projects[0]?.vercelProject, "unexpected-app");
  assert.match(feed.sourceLabel, /^Live: Vercel/);
});

test("source labels cover partial and failed feeds", () => {
  assert.equal(
    describeSources({ registry: "snapshot", vercel: "off", pulls: "off" }, { github: false, vercel: false }).sourceLabel,
    "Snapshot mode. Add VERCEL_API_TOKEN and GITHUB_TOKEN in Vercel env vars for the live feed.",
  );
  assert.equal(
    describeSources({ registry: "error", vercel: "error", pulls: "error" }, { github: true, vercel: true }).mode,
    "snapshot",
  );
  assert.match(
    describeSources({ registry: "github", vercel: "live", pulls: "error" }, { github: true, vercel: true }).sourceLabel,
    /Open pull requests could not be loaded/,
  );
});

test("the checked-in snapshot still names Dholera Work Board", () => {
  const data = portfolio as Portfolio;
  const row = data.projects.find((item) => item.id === "work-board");
  assert.equal(row?.name, "Dholera Work Board");
  assert.ok(data.projects.length >= 8);
});
