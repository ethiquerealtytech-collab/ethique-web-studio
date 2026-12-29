import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseMeeting, readMeetings } from "./meetings";

test("parseMeeting reads snake_case next steps and fills a missing owner", () => {
  const { meeting, problem } = parseMeeting(
    { date: "2026-12-28", title: "Sync Up - Websites", attendees: ["Sunil"], next_steps: [{ task: "Fix hero", owner: "Claude" }, { task: "No owner" }, "Plain step"] },
    "2026-12-28.json",
  );
  assert.equal(problem, null);
  assert.deepEqual(meeting?.nextSteps.map((s) => s.owner), ["Claude", "Not set", "Not set"]);
});

test("parseMeeting rejects a bad date or missing title", () => {
  assert.ok(parseMeeting({ date: "28-12-2026", title: "x" }, "a.json").problem);
  assert.ok(parseMeeting({ date: "2026-12-28" }, "b.json").problem);
});

test("readMeetings sorts newest first and lists broken files", () => {
  const dir = mkdtempSync(join(tmpdir(), "meet-"));
  writeFileSync(join(dir, "2026-12-21.json"), JSON.stringify({ date: "2026-12-21", title: "Old" }));
  writeFileSync(join(dir, "2026-12-28.json"), JSON.stringify({ date: "2026-12-28", title: "New" }));
  writeFileSync(join(dir, "2026-12-29.json"), "{not json");
  writeFileSync(join(dir, "README.md"), "ignored");
  const { meetings, problems } = readMeetings(dir);
  assert.deepEqual(meetings.map((m) => m.title), ["New", "Old"]);
  assert.equal(problems.length, 1);
});

test("readMeetings returns empty when the folder is missing", () => {
  assert.deepEqual(readMeetings("/nope/meetings"), { meetings: [], problems: [] });
});

test("parseMeeting reads grouped topics and the seeded 28 Dec file", async () => {
  const { readFileSync } = await import("node:fs");
  const raw = JSON.parse(readFileSync(new URL("../../meetings/2026-12-28.json", import.meta.url), "utf8"));
  const { meeting, problem } = parseMeeting(raw, "2026-12-28.json");
  assert.equal(problem, null);
  assert.equal(meeting?.topics[0].heading, "Numbers and brand structure");
  assert.ok((meeting?.nextSteps.length ?? 0) >= 10);
  assert.equal(meeting?.time, "4:41 PM - 5:18 PM IST");
});
