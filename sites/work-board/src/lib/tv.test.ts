import assert from "node:assert/strict";
import test from "node:test";
import type { BoardFeed, BoardProject, Domain } from "../data/types";
import { buildTvCards, daysUntil, displayName, isAlarm, isCompanyWebsite, summarize, type Uptime } from "./tv";
import { checkOne, classify } from "./uptime";

const NOW = Date.UTC(2026, 11, 17, 12, 0, 0);

function project(over: Partial<BoardProject>): BoardProject {
  return {
    id: "x", name: "x", scope: "public", status: "live", phase: null, vercelProject: null, repo: null, code: null,
    liveUrl: null, customDomain: null, staleUrl: null, previewUrl: null, prUrl: null, previewNote: null, owner: null,
    attention: null, happening: "", production: null, previews: [], pullRequests: [], ...over,
  };
}

function feed(projects: BoardProject[], domains: Domain[] = []): BoardFeed {
  return {
    generatedAt: "", generatedAtIst: "17 Dec 2026, 17:30 IST", mode: "live", sourceLabel: "", sources: { registry: "github", vercel: "live", pulls: "live" },
    warnings: [], updated: "", source: "", godaddy_alert: "", projects, domains, previews: [], pulls: [], unassignedPulls: [], bots: [], attention: [],
  };
}

test("internal tools and legacy rows are not company websites", () => {
  assert.equal(isCompanyWebsite(project({ id: "work-board", scope: "internal" })), false);
  assert.equal(isCompanyWebsite(project({ id: "ethique-realty-seven", scope: "legacy" })), false);
  assert.equal(isCompanyWebsite(project({ id: "dsirgyan", scope: "public" })), true);
  assert.equal(isCompanyWebsite(project({ id: "swan-engine-dholera-atlas", scope: "internal", vercelProject: "swan-engine-dholera-atlas" })), true);
});

test("live URL wins, then the newest ready preview", () => {
  const live = project({ id: "a", name: "A", liveUrl: "https://a.com" });
  const prev = project({
    id: "b", name: "B", scope: "internal", vercelProject: "swan-engine-b",
    previews: [
      { id: "1", projectId: "p", projectName: "b", url: "b-old.vercel.app", branch: "site/b", prNumber: null, prUrl: null, state: "READY", commitSha: null, deployedAt: "2026-12-16T10:00:00Z", deployedAtIst: null, repo: null, source: "vercel" },
      { id: "2", projectId: "p", projectName: "b", url: "b-new.vercel.app", branch: "site/b", prNumber: null, prUrl: null, state: "READY", commitSha: null, deployedAt: "2026-12-17T10:00:00Z", deployedAtIst: null, repo: null, source: "vercel" },
      { id: "3", projectId: "p", projectName: "b", url: "b-err.vercel.app", branch: "site/b", prNumber: null, prUrl: null, state: "ERROR", commitSha: null, deployedAt: "2026-12-17T11:00:00Z", deployedAtIst: null, repo: null, source: "vercel" },
    ],
  });
  const cards = buildTvCards(feed([live, prev]), new Map(), NOW);
  assert.equal(cards.find((c) => c.id === "a")?.url, "https://a.com");
  assert.equal(cards.find((c) => c.id === "a")?.stage, "live");
  assert.equal(cards.find((c) => c.id === "b")?.url, "https://b-new.vercel.app");
  assert.equal(cards.find((c) => c.id === "b")?.stage, "preview");
});

test("down sites come first and raise the alarm; summary counts them", () => {
  const up: Uptime = { state: "up", httpStatus: 200, ms: 120 };
  const down: Uptime = { state: "down", httpStatus: 503, ms: 900 };
  const cards = buildTvCards(
    feed([project({ id: "a", name: "A", liveUrl: "https://a.com" }), project({ id: "z", name: "Z", liveUrl: "https://z.com" })]),
    new Map([["https://a.com", up], ["https://z.com", down]]),
    NOW,
  );
  assert.equal(cards.at(0)?.id, "z");
  assert.equal(isAlarm(cards.at(0)!), true);
  const s = summarize(cards, feed([]));
  assert.deepEqual([s.total, s.live, s.down], [2, 2, 1]);
});

test("domain expiry is matched by host and counted in days", () => {
  const domains: Domain[] = [{ domain: "a.com", registrar: "GoDaddy", status: "live", phase: "", vercel: null, notes: "", priority: "low", expires: "2026-12-27" }];
  const cards = buildTvCards(feed([project({ id: "a", name: "A", liveUrl: "https://www.a.com" })], domains), new Map(), NOW);
  assert.equal(cards.at(0)?.domainDaysLeft, 9);
  assert.equal(daysUntil("2026-12-14", NOW), -4);
  assert.equal(daysUntil(null, NOW), null);
});

test("status codes map to plain states", () => {
  assert.equal(classify(200), "up");
  assert.equal(classify(301), "up");
  assert.equal(classify(401), "protected");
  assert.equal(classify(404), "down");
  assert.equal(classify(502), "down");
});

test("a network error counts as down, and HEAD falls back to GET", async () => {
  const fail = await checkOne("https://x.test", async () => { throw new Error("offline"); });
  assert.equal(fail.state, "down");
  const methods: string[] = [];
  const ok = await checkOne("https://y.test", async (_u, init) => {
    methods.push(String(init?.method));
    return new Response(null, { status: init?.method === "HEAD" ? 405 : 200 });
  });
  assert.equal(ok.state, "up");
  assert.deepEqual(methods, ["HEAD", "GET"]);
});

test("Vercel project names read as plain words, domains stay", () => {
  assert.equal(displayName("swan-engine-dholera-lothal-trip"), "Dholera lothal trip");
  assert.equal(displayName("dsirgyan.com"), "dsirgyan.com");
});

test("live sites come before previews, even a preview with an old failed deploy", async () => {
  const { sortCards } = await import("./tv");
  const base = { url: null, uptime: { state: "up" as const, httpStatus: 200, ms: 1 }, phase: null, domain: null, domainExpires: null, domainDaysLeft: null, openPulls: 0, attention: null, plan: null };
  const cards = sortCards([
    { ...base, id: "p", name: "A preview", stage: "preview", lastDeploy: { state: "ERROR", when: null, branch: "main" } },
    { ...base, id: "l", name: "Z live", stage: "live", lastDeploy: { state: "READY", when: null, branch: "main" } },
    { ...base, id: "d", name: "M down", stage: "preview", lastDeploy: null, uptime: { state: "down", httpStatus: 500, ms: 1 } },
  ]);
  assert.deepEqual(cards.map((c) => c.id), ["d", "l", "p"]);
});
