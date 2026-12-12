import assert from "node:assert/strict";
import test from "node:test";
import type { BoardFeed } from "../data/types";
import { buildFeed } from "./merge";
import { handleStatusRequest, toStatusBody } from "./status";

function emptyFeed(): BoardFeed {
  return buildFeed({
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
    registry: { status: "off" },
    vercel: { status: "off" },
    pulls: { status: "off" },
    tokens: { github: false, vercel: false },
    now: Date.UTC(2026, 11, 12, 10, 30, 0),
  });
}

test("status body has the fields bots read", () => {
  const body = toStatusBody(emptyFeed());
  assert.equal(body.mode, "snapshot");
  assert.equal(typeof body.generatedAt, "string");
  assert.ok(body.summary);
  assert.ok(Array.isArray(body.projects));
  assert.ok(Array.isArray(body.previews));
  assert.ok(Array.isArray(body.attention));
  assert.equal(body.summary.counts.projects, 0);
});

test("GET /api/status is open when STATUS_API_TOKEN is unset", async () => {
  const response = await handleStatusRequest(new Request("http://board.local/api/status"), {
    token: null,
    load: async () => emptyFeed(),
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.mode, "snapshot");
  assert.equal(body.summary.label.includes("VERCEL_API_TOKEN"), true);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("GET /api/status requires the bearer token when it is set", async () => {
  const token = "status-secret";
  const load = async () => emptyFeed();
  const missing = await handleStatusRequest(new Request("http://board.local/api/status"), { token, load });
  assert.equal(missing.status, 401);
  const missingBody = await missing.json();
  assert.deepEqual(missingBody, { error: "Unauthorized" });
  assert.equal(JSON.stringify(missingBody).includes(token), false);

  const wrong = await handleStatusRequest(
    new Request("http://board.local/api/status", { headers: { authorization: "Bearer no" } }),
    { token, load },
  );
  assert.equal(wrong.status, 401);

  const ok = await handleStatusRequest(
    new Request("http://board.local/api/status?refresh=1", { headers: { authorization: `Bearer ${token}` } }),
    {
      token,
      load: async (refresh) => {
        assert.equal(refresh, true);
        return emptyFeed();
      },
    },
  );
  assert.equal(ok.status, 200);
});

test("GET /api/status hides a loader failure", async () => {
  const response = await handleStatusRequest(new Request("http://board.local/api/status"), {
    token: null,
    load: async () => {
      throw new Error("token leaked ghp_secret");
    },
  });
  assert.equal(response.status, 500);
  const body = await response.json();
  assert.equal(body.error, "The board could not be loaded.");
  assert.equal(JSON.stringify(body).includes("ghp_"), false);
});
