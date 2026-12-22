export const SESSION_COOKIE = "dwb_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 14;

const SESSION_MESSAGE = "dholera-work-board-v1";

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function sessionToken(password: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(SESSION_MESSAGE));
  return toHex(new Uint8Array(signature));
}

export async function safeEqual(left: string, right: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const digest = async (value: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
  const [a, b] = await Promise.all([digest(left), digest(right)]);
  let mismatch = 0;
  for (let index = 0; index < a.length; index += 1) mismatch |= a[index] ^ b[index];
  return mismatch === 0;
}

export async function passwordsMatch(submitted: string, expected: string): Promise<boolean> {
  if (!submitted || submitted.length > 200) return false;
  const [got, want] = await Promise.all([sessionToken(submitted), sessionToken(expected)]);
  return safeEqual(got, want);
}

/** Open when STATUS_API_TOKEN is unset. Otherwise require an exact bearer token. */
export async function authorizeBearer(header: string | null, token: string | null | undefined): Promise<boolean> {
  const expected = token?.trim();
  if (!expected) return true;
  const value = header?.trim() ?? "";
  return safeEqual(value, `Bearer ${expected}`);
}

export function isPublicBoardPath(pathname: string): boolean {
  if (pathname === "/login" || pathname.startsWith("/login/")) return true;
  if (pathname === "/api/login" || pathname.startsWith("/api/login/")) return true;
  if (pathname === "/auth/google" || pathname === "/auth/callback") return true;
  if (pathname === "/api/status" || pathname.startsWith("/api/status/")) return true;
  if (pathname === "/robots.txt") return true;
  if (pathname === "/favicon.ico" || pathname === "/favicon.svg" || pathname === "/apple-touch-icon.png") return true;
  if (pathname.startsWith("/_next/static/") || pathname.startsWith("/_next/image/")) return true;
  return false;
}

/** Same-origin relative path only. Anything else becomes the home page. */
export function safeNextPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/";
  if (value.includes("://") || value.includes("\\") || value.includes("\n") || value.includes("\r")) return "/";
  try {
    const url = new URL(value, "https://work-board.internal");
    if (url.origin !== "https://work-board.internal" || url.username || url.password) return "/";
    return `${url.pathname}${url.search}`;
  } catch {
    return "/";
  }
}
