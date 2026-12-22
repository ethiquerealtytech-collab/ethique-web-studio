/**
 * Google sign-in through Supabase Auth, with plain fetch (no SDK).
 *
 * Flow: /auth/google starts a PKCE login, Supabase sends the user to Google,
 * Google returns to Supabase, Supabase returns to /auth/callback with a code.
 * We swap the code for tokens and keep them in httpOnly cookies.
 *
 * Every protected request asks Supabase for the caller's own row in
 * public.board_members (row level security returns only that row). That one
 * call checks the token and the membership together. If Supabase cannot be
 * reached, the board stays closed.
 */

export const DEFAULT_SUPABASE_URL = "https://xpnupzhsqmnsykpjmhjw.supabase.co";
/** Publishable key. Safe in code: it only identifies the project. */
export const DEFAULT_SUPABASE_KEY = "sb_publishable_CQwBU1IQ_4ecb7Ifh8Ektw_XnP-ynfR";

export const ACCESS_COOKIE = "dwb_at";
export const REFRESH_COOKIE = "dwb_rt";
export const PKCE_COOKIE = "dwb_pkce";
export const ACCESS_MAX_AGE = 60 * 60;
export const REFRESH_MAX_AGE = 60 * 60 * 24 * 14;
export const PKCE_MAX_AGE = 60 * 10;

export type SupabaseConfig = { url: string; key: string };
export type Role = "admin" | "team" | "screen";
export type Member = { email: string; name: string; role: Role };
export type Tokens = { accessToken: string; refreshToken: string };

export type MemberCheck =
  | { ok: true; member: Member }
  | { ok: false; reason: "expired" | "not_member" | "unavailable" };

type EnvSource = Record<string, string | undefined>;

function clean(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

/** Google login is on unless BOARD_AUTH=password is set. */
export function readSupabaseConfig(source: EnvSource = process.env): SupabaseConfig | null {
  if (clean(source["BOARD_AUTH"]) === "password") return null;
  const url = (clean(source["SUPABASE_URL"]) ?? DEFAULT_SUPABASE_URL).replace(/\/+$/, "");
  const key = clean(source["SUPABASE_PUBLISHABLE_KEY"]) ?? DEFAULT_SUPABASE_KEY;
  return { url, key };
}

export function base64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function newVerifier(): string {
  const bytes = new Uint8Array(48);
  crypto.getRandomValues(bytes);
  return base64Url(bytes);
}

export async function challengeFor(verifier: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return base64Url(new Uint8Array(digest));
}

export function authorizeUrl(config: SupabaseConfig, redirectTo: string, challenge: string): string {
  const url = new URL(`${config.url}/auth/v1/authorize`);
  url.searchParams.set("provider", "google");
  url.searchParams.set("redirect_to", redirectTo);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "s256");
  url.searchParams.set("scopes", "email profile");
  return url.toString();
}

/** Cookie value is "<verifier>.<next path>". The verifier is base64url, so it has no dot. */
export function packPkce(verifier: string, next: string): string {
  return `${verifier}.${encodeURIComponent(next)}`;
}

export function unpackPkce(value: string | undefined): { verifier: string; next: string } | null {
  if (!value) return null;
  const dot = value.indexOf(".");
  if (dot < 20) return null;
  const verifier = value.slice(0, dot);
  if (!/^[A-Za-z0-9_-]+$/.test(verifier)) return null;
  let next = "/";
  try {
    next = decodeURIComponent(value.slice(dot + 1)) || "/";
  } catch {
    next = "/";
  }
  return { verifier, next };
}

function headers(config: SupabaseConfig, accessToken?: string): Record<string, string> {
  const out: Record<string, string> = { apikey: config.key, "content-type": "application/json" };
  if (accessToken) out.authorization = `Bearer ${accessToken}`;
  return out;
}

function readTokens(body: unknown): Tokens | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const accessToken = record.access_token;
  const refreshToken = record.refresh_token;
  if (typeof accessToken !== "string" || typeof refreshToken !== "string") return null;
  if (!accessToken || !refreshToken) return null;
  return { accessToken, refreshToken };
}

export async function exchangeCode(
  config: SupabaseConfig,
  code: string,
  verifier: string,
  fetcher: typeof fetch = fetch,
): Promise<Tokens | null> {
  try {
    const response = await fetcher(`${config.url}/auth/v1/token?grant_type=pkce`, {
      method: "POST",
      headers: headers(config),
      body: JSON.stringify({ auth_code: code, code_verifier: verifier }),
      cache: "no-store",
    });
    if (!response.ok) return null;
    return readTokens(await response.json());
  } catch {
    return null;
  }
}

export async function refreshTokens(
  config: SupabaseConfig,
  refreshToken: string,
  fetcher: typeof fetch = fetch,
): Promise<Tokens | null> {
  try {
    const response = await fetcher(`${config.url}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: headers(config),
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
    });
    if (!response.ok) return null;
    return readTokens(await response.json());
  } catch {
    return null;
  }
}

function readMember(body: unknown): Member | null {
  if (!Array.isArray(body) || body.length !== 1) return null;
  const row = body[0] as Record<string, unknown>;
  const role = row.role;
  if (row.active !== true || typeof row.email !== "string") return null;
  if (role !== "admin" && role !== "team" && role !== "screen") return null;
  return { email: row.email, name: typeof row.name === "string" ? row.name : "", role };
}

/** One call: Supabase checks the token, row level security returns only the caller's row. */
export async function checkMember(
  config: SupabaseConfig,
  accessToken: string,
  fetcher: typeof fetch = fetch,
): Promise<MemberCheck> {
  try {
    const response = await fetcher(`${config.url}/rest/v1/board_members?select=email,name,role,active&limit=2`, {
      headers: headers(config, accessToken),
      cache: "no-store",
    });
    if (response.status === 401 || response.status === 403) return { ok: false, reason: "expired" };
    if (!response.ok) return { ok: false, reason: "unavailable" };
    const member = readMember(await response.json());
    return member ? { ok: true, member } : { ok: false, reason: "not_member" };
  } catch {
    return { ok: false, reason: "unavailable" };
  }
}

/** Best effort: ends the Supabase session so the refresh token stops working. */
export async function signOut(config: SupabaseConfig, accessToken: string, fetcher: typeof fetch = fetch): Promise<void> {
  try {
    await fetcher(`${config.url}/auth/v1/logout?scope=local`, {
      method: "POST",
      headers: headers(config, accessToken),
      cache: "no-store",
    });
  } catch {
    // Cookies are cleared either way.
  }
}

export function cookieOptions(request: Request, maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: new URL(request.url).protocol === "https:",
    path: "/",
    maxAge,
  };
}
