import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../scripts/ignore-build.sh");
const appRoot = path.join(path.dirname(script), "..");

function run(env: NodeJS.ProcessEnv) {
  return spawnSync("bash", [script], { cwd: appRoot, env, encoding: "utf8" });
}

test("ignore script builds when there is no previous deploy", () => {
  const env = { ...process.env };
  delete env.VERCEL_GIT_PREVIOUS_SHA;
  const result = run(env);
  assert.equal(result.status, 1);
});

test("ignore script skips when this directory did not change", () => {
  const result = run({ ...process.env, VERCEL_GIT_PREVIOUS_SHA: "HEAD" });
  assert.equal(result.status, 0);
});

test("ignore script builds when git cannot compare the previous SHA", () => {
  const result = run({ ...process.env, VERCEL_GIT_PREVIOUS_SHA: "not-a-real-sha" });
  assert.notEqual(result.status, 0);
});
