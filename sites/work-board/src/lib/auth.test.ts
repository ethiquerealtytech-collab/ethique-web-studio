import assert from "node:assert/strict";
import test from "node:test";
import { authorizeBearer, isPublicBoardPath, passwordsMatch, safeNextPath, sessionToken } from "./auth";

test("bearer auth stays open until a token is set", async () => {
  assert.equal(await authorizeBearer(null, null), true);
  assert.equal(await authorizeBearer(null, "   "), true);
  assert.equal(await authorizeBearer(null, "secret"), false);
  assert.equal(await authorizeBearer("Bearer secret", "secret"), true);
  assert.equal(await authorizeBearer("Bearer secret-extra", "secret"), false);
  assert.equal(await authorizeBearer("Bearer wrong", "secret"), false);
});

test("password match is exact and ignores an empty gate", async () => {
  assert.equal(await passwordsMatch("correct horse", "correct horse"), true);
  assert.equal(await passwordsMatch("wrong", "correct horse"), false);
  assert.equal(await passwordsMatch("", "correct horse"), false);
  assert.equal(await passwordsMatch("x".repeat(201), "x".repeat(201)), false);
  const token = await sessionToken("correct horse");
  assert.equal(token, await sessionToken("correct horse"));
  assert.notEqual(token, await sessionToken("other"));
});

test("public paths leave robots and the status API open", () => {
  assert.equal(isPublicBoardPath("/robots.txt"), true);
  assert.equal(isPublicBoardPath("/api/status"), true);
  assert.equal(isPublicBoardPath("/api/status/"), true);
  assert.equal(isPublicBoardPath("/login"), true);
  assert.equal(isPublicBoardPath("/api/login"), true);
  assert.equal(isPublicBoardPath("/favicon.ico"), true);
  assert.equal(isPublicBoardPath("/_next/static/chunk.js"), true);
  assert.equal(isPublicBoardPath("/"), false);
  assert.equal(isPublicBoardPath("/attention"), false);
  assert.equal(isPublicBoardPath("/api/logout"), false);
  assert.equal(isPublicBoardPath("/login-help"), false);
});

test("next path stays on this board", () => {
  assert.equal(safeNextPath("/attention"), "/attention");
  assert.equal(safeNextPath("/previews?refresh=1"), "/previews?refresh=1");
  assert.equal(safeNextPath("https://evil.example/steal"), "/");
  assert.equal(safeNextPath("//evil.example"), "/");
  assert.equal(safeNextPath("/\\evil"), "/");
  assert.equal(safeNextPath(null), "/");
});
