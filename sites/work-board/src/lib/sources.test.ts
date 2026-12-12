import assert from "node:assert/strict";
import test from "node:test";
import { readEnv } from "./env";
import { loadBoardData } from "./load";
import { fetchOpenPulls, fetchRegistry, fetchVercel, type FetchLike } from "./sources";

const quietEnv = {
  githubToken: null,
  vercelToken: null,
  vercelTeamId: "team_test",
  statusToken: null,
  password: null,
};

function json(body: unknown, status = 200): Response {
  return Response.json(body, { status });
}

test("missing tokens stay on the snapshot and do not fetch", async () => {
  let called = false;
  const fetchImpl: FetchLike = async () => {
    called = true;
    throw new Error("network");
  };
  const feed = await loadBoardData({
    env: quietEnv,
    snapshot: {
      updated: "2026-12-12",
      source: "test",
      godaddy_ui_count: 0,
      godaddy_scraped_unique: 0,
      inventory_total: 0,
      godaddy_alert: "",
      projects: [],
      domains: [],
    },
    fetchImpl,
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
  assert.equal(called, false);
  assert.equal(feed.mode, "snapshot");
});

test("registry accepts a raw file and a base64 envelope", async () => {
  const bots = Buffer.from(
    JSON.stringify({ bots: [{ id: "websites-status", name: "Websites status", ownedPhases: [4] }] }),
  ).toString("base64");
  const result = await fetchRegistry("token", async (url) => {
    if (url.includes("bots.json")) return json({ encoding: "base64", content: bots });
    return json({
      sites: [{ id: "ethiquerealty-com", phase: 4, vercel: { project: "ethique-web-studio", productionUrl: "https://ethiquerealty.com" } }],
    });
  });
  assert.equal(result.status, "ok");
  if (result.status !== "ok") return;
  assert.equal(result.sites[0]?.vercelProject, "ethique-web-studio");
  assert.equal(result.bots[0]?.id, "websites-status");
});

test("a rejected GitHub token falls back without leaking the token", async () => {
  const result = await fetchRegistry("ghp_secret", async () => new Response("no", { status: 401 }));
  assert.equal(result.status, "error");
  if (result.status !== "error") return;
  assert.match(result.message, /401/);
  assert.equal(result.message.includes("ghp_secret"), false);
});

test("Vercel pages projects and deployments, then fills a missing production deploy", async () => {
  const fetchImpl: FetchLike = async (url) => {
    if (url.includes("/v9/projects")) {
      if (url.includes("from=111")) {
        return json({ projects: [{ id: "prj_2", name: "second-app" }], pagination: { next: null } });
      }
      return json({ projects: [{ id: "prj_1", name: "first-app" }], pagination: { next: 111 } });
    }
    if (url.includes("projectId=prj_2")) {
      return json({
        deployments: [
          {
            uid: "dpl_prod_2",
            name: "second-app",
            projectId: "prj_2",
            url: "second-app.vercel.app",
            state: "BUILDING",
            created: Date.UTC(2026, 11, 12, 9, 0, 0),
            target: "production",
            meta: { githubCommitSha: "abc123456789" },
          },
        ],
      });
    }
    if (url.includes("until=222")) {
      return json({ deployments: [], pagination: { next: null } });
    }
    return json({
      deployments: [
        {
          uid: "dpl_preview",
          name: "first-app",
          projectId: "prj_1",
          url: "first-preview.vercel.app",
          state: "READY",
          created: Date.UTC(2026, 11, 12, 8, 0, 0),
          target: null,
          meta: { githubCommitRef: "design/feed", githubPrId: "7", githubCommitOrg: "ethiquerealtytech-collab", githubCommitRepo: "ethique-web-studio" },
        },
      ],
      pagination: { next: 222 },
    });
  };
  const result = await fetchVercel("vercel-token", "team_test", fetchImpl);
  assert.equal(result.status, "ok");
  if (result.status !== "ok") return;
  assert.equal(result.projects.length, 2);
  assert.equal(result.deployments.some((item) => item.id === "dpl_prod_2" && item.state === "BUILDING"), true);
  assert.equal(result.deployments.some((item) => item.prNumber === 7 && item.url === "https://first-preview.vercel.app"), true);
  assert.equal(JSON.stringify(result).includes("vercel-token"), false);
});

test("open pull requests keep the branch and changed files", async () => {
  const result = await fetchOpenPulls("token", async (url) => {
    if (url.includes("/search/issues")) {
      return json({
        total_count: 1,
        items: [
          {
            number: 4,
            title: "Live feed",
            html_url: "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/4",
            repository_url: "https://api.github.com/repos/ethiquerealtytech-collab/ethique-web-studio",
            pull_request: {},
          },
        ],
      });
    }
    if (url.includes("/files")) {
      return json([{ filename: "sites/work-board/src/app/page.tsx" }]);
    }
    return json({
      number: 4,
      title: "Live feed",
      html_url: "https://github.com/ethiquerealtytech-collab/ethique-web-studio/pull/4",
      updated_at: "2026-12-12T10:00:00Z",
      head: { ref: "cursor/live-feed" },
    });
  });
  assert.equal(result.status, "ok");
  if (result.status !== "ok") return;
  assert.equal(result.pulls[0]?.branch, "cursor/live-feed");
  assert.deepEqual(result.filesByPull.get("ethique-web-studio#4"), ["sites/work-board/src/app/page.tsx"]);
});

test("readEnv treats blank tokens as unset and keeps the default team", () => {
  const env = readEnv({ GITHUB_TOKEN: "  ", VERCEL_API_TOKEN: "", VERCEL_TEAM_ID: " team_custom " });
  assert.equal(env.githubToken, null);
  assert.equal(env.vercelToken, null);
  assert.equal(env.vercelTeamId, "team_custom");
});
