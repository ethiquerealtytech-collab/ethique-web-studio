import assert from "node:assert/strict";
import test from "node:test";
import { PLANS, planFor, readPlans } from "./plans";

test("plans.json loads and every row is valid", () => {
  assert.ok(PLANS.byProject.size >= 20);
  assert.ok(PLANS.owners.length >= 1);
  assert.ok(planFor(["swan-engine-dholerafraud"]), "Fraud Check has a plan row");
  assert.equal(planFor(["swan-engine-dholera-tenders"])?.owner, "Grok");
});

test("bad rows are dropped and the first match wins", () => {
  const plans = readPlans({
    owners: [{ owner: "A", doing: "x" }, { owner: 3 }],
    sites: [
      { match: ["p"], state: "doing", owner: "A", now: "n", next: "x", waitingOn: null },
      { match: ["p"], state: "calm", owner: "B", now: "n", next: "x", waitingOn: null },
      { match: ["q"], state: "sleeping", owner: "A", now: "n", next: "x", waitingOn: null },
    ],
  });
  assert.equal(plans.owners.length, 1);
  assert.equal(planFor(["p"], plans)?.owner, "A");
  assert.equal(planFor(["q"], plans), null);
  assert.equal(planFor([null, "missing"], plans), null);
});

test("garbage file gives empty plans, not a crash", () => {
  const plans = readPlans("nope");
  assert.equal(plans.byProject.size, 0);
  assert.deepEqual(plans.owners, []);
});

test("a row's own updated date wins, else the file date", async () => {
  const { readPlans } = await import("./plans");
  const base = { state: "doing", owner: "A", now: "n", next: "x", waitingOn: null };
  const out = readPlans({ updated: "2026-12-20", owners: [], sites: [{ ...base, match: ["a"], updated: "2026-12-25" }, { ...base, match: ["b"] }] });
  assert.equal(out.byProject.get("a")?.updated, "2026-12-25");
  assert.equal(out.byProject.get("b")?.updated, "2026-12-20");
});
