import assert from "node:assert/strict";
import test from "node:test";
import { formatIst } from "./time";

test("formatIst uses Asia/Kolkata", () => {
  const stamp = Date.UTC(2026, 11, 12, 10, 30, 0);
  assert.equal(formatIst(stamp), "12 Dec 2026, 16:00 IST");
});
