import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPublicBoardPath, safeEqual, SESSION_COOKIE, sessionToken } from "@/lib/auth";
import { readEnv } from "@/lib/env";
import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE,
  checkMember,
  cookieOptions,
  readSupabaseConfig,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  refreshTokens,
  type SupabaseConfig,
} from "@/lib/supabase-auth";

function toLogin(request: NextRequest, error?: string) {
  const login = request.nextUrl.clone();
  login.pathname = "/login";
  login.search = "";
  const next = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  if (next !== "/") login.searchParams.set("next", next);
  if (error) login.searchParams.set("error", error);
  const response = NextResponse.redirect(login);
  if (error === "not_member") {
    response.cookies.set(ACCESS_COOKIE, "", cookieOptions(request, 0));
    response.cookies.set(REFRESH_COOKIE, "", cookieOptions(request, 0));
  }
  return response;
}

/** Google sign-in: a valid Supabase session and an active row in board_members. Fails closed. */
async function googleGate(request: NextRequest, config: SupabaseConfig) {
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (accessToken) {
    const check = await checkMember(config, accessToken);
    if (check.ok) return NextResponse.next();
    if (check.reason === "not_member") return toLogin(request, "not_member");
    if (check.reason === "unavailable") return toLogin(request, "down");
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return toLogin(request);
  const tokens = await refreshTokens(config, refreshToken);
  if (!tokens) return toLogin(request);
  const check = await checkMember(config, tokens.accessToken);
  if (!check.ok) return toLogin(request, check.reason === "not_member" ? "not_member" : "down");

  // Pass the fresh token to this request and save it for the next ones.
  request.cookies.set(ACCESS_COOKIE, tokens.accessToken);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set(ACCESS_COOKIE, tokens.accessToken, cookieOptions(request, ACCESS_MAX_AGE));
  response.cookies.set(REFRESH_COOKIE, tokens.refreshToken, cookieOptions(request, REFRESH_MAX_AGE));
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isPublicBoardPath(pathname)) return NextResponse.next();

  const config = readSupabaseConfig();
  if (config) return googleGate(request, config);

  const password = readEnv().password;
  if (!password) return NextResponse.next();
  const expected = await sessionToken(password);
  const got = request.cookies.get(SESSION_COOKIE)?.value ?? "";
  if (await safeEqual(got, expected)) return NextResponse.next();
  return toLogin(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg|apple-touch-icon.png|robots.txt|login|auth/|api/login|api/status).*)",
  ],
};
