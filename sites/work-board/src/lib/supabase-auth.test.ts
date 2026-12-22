import assert from "node:assert/strict";
import test from "node:test";
import {
  authorizeUrl,
  challengeFor,
  checkMember,
  exchangeCode,
  newVerifier,
  packPkce,
  readSupabaseConfig,
  refreshTokens,
  unpackPkce,
} from "./supabase-auth";

const config = { url: "https://example.supabase.co", key: "sb_publishable_test" };

function fakeFetch(status: number, body: unknown, seen: { url?: string; init?: RequestInit } = {}): typeof fetch {
  return (async (url: string, init?: RequestInit) => {
    seen.url = String(url);
    seen.init = init;
    return new Response(JSON.stringify(body), { status });
  }) as typeof fetch;
}

test("Google login is on by default and can be switched back to the password", () => {
  assert.ok(readSupabaseConfig({}));
  assert.equal(readSupabaseConfig({ BOARD_AUTH: "password" }), null);
  assert.equal(readSupabaseConfig({ SUPABASE_URL: "https://x.supabase.co/" })?.url, "https://x.supabase.co");
});

test("PKCE verifier and challenge match RFC 7636", async () => {
  const verifier = newVerifier();
  assert.match(verifier, /^[A-Za-z0-9_-]{43,128}$/);
  // RFC 7636 appendix B example.
  assert.equal(
    await challengeFor("dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"),
    "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM",
  );
  const url = new URL(authorizeUrl(config, "https://board.test/auth/callback", "abc"));
  assert.equal(url.pathname, "/auth/v1/authorize");
  assert.equal(url.searchParams.get("provider"), "google");
  assert.equal(url.searchParams.get("code_challenge_method"), "s256");
});

test("PKCE cookie keeps the next path and rejects junk", () => {
  const verifier = newVerifier();
  assert.deepEqual(unpackPkce(packPkce(verifier, "/tv?x=1")), { verifier, next: "/tv?x=1" });
  assert.equal(unpackPkce(undefined), null);
  assert.equal(unpackPkce("short.x"), null);
  assert.equal(unpackPkce("bad value with spaces and more chars.x"), null);
});

test("member check: own active row passes, everything else stays closed", async () => {
  const seen: { url?: string; init?: RequestInit } = {};
  const ok = await checkMember(config, "token", fakeFetch(200, [{ email: "a@b.com", name: "A", role: "team", active: true }], seen));
  assert.deepEqual(ok, { ok: true, member: { email: "a@b.com", name: "A", role: "team" } });
  assert.equal((seen.init?.headers as Record<string, string>).authorization, "Bearer token");

  assert.deepEqual(await checkMember(config, "t", fakeFetch(200, [])), { ok: false, reason: "not_member" });
  assert.deepEqual(
    await checkMember(config, "t", fakeFetch(200, [{ email: "a@b.com", role: "team", active: false }])),
    { ok: false, reason: "not_member" },
  );
  assert.deepEqual(
    await checkMember(config, "t", fakeFetch(200, [{ email: "a@b.com", role: "owner", active: true }])),
    { ok: false, reason: "not_member" },
  );
  assert.deepEqual(await checkMember(config, "t", fakeFetch(401, {})), { ok: false, reason: "expired" });
  assert.deepEqual(await checkMember(config, "t", fakeFetch(500, {})), { ok: false, reason: "unavailable" });
  const broken = (async () => {
    throw new Error("offline");
  }) as unknown as typeof fetch;
  assert.deepEqual(await checkMember(config, "t", broken), { ok: false, reason: "unavailable" });
});

test("token swaps need both tokens", async () => {
  const good = { access_token: "a", refresh_token: "r" };
  assert.deepEqual(await exchangeCode(config, "c", "v", fakeFetch(200, good)), { accessToken: "a", refreshToken: "r" });
  assert.equal(await exchangeCode(config, "c", "v", fakeFetch(400, { error: "bad" })), null);
  assert.equal(await refreshTokens(config, "r", fakeFetch(200, { access_token: "a" })), null);
  assert.deepEqual(await refreshTokens(config, "r", fakeFetch(200, good)), { accessToken: "a", refreshToken: "r" });
});
