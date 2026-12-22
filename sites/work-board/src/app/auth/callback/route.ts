import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { safeNextPath } from "@/lib/auth";
import {
  ACCESS_COOKIE,
  ACCESS_MAX_AGE,
  checkMember,
  cookieOptions,
  exchangeCode,
  PKCE_COOKIE,
  readSupabaseConfig,
  REFRESH_COOKIE,
  REFRESH_MAX_AGE,
  signOut,
  unpackPkce,
} from "@/lib/supabase-auth";

export const dynamic = "force-dynamic";

function toLogin(request: NextRequest, error: string, next = "/") {
  const url = new URL("/login", request.url);
  url.searchParams.set("error", error);
  if (next !== "/") url.searchParams.set("next", next);
  const response = NextResponse.redirect(url, 303);
  response.cookies.set(PKCE_COOKIE, "", cookieOptions(request, 0));
  return response;
}

export async function GET(request: NextRequest) {
  const config = readSupabaseConfig();
  if (!config) return NextResponse.redirect(new URL("/login", request.url), 303);

  const pkce = unpackPkce(request.cookies.get(PKCE_COOKIE)?.value);
  const code = request.nextUrl.searchParams.get("code");
  if (!pkce || !code) return toLogin(request, "google");
  const next = safeNextPath(pkce.next);

  const tokens = await exchangeCode(config, code, pkce.verifier);
  if (!tokens) return toLogin(request, "google", next);

  const check = await checkMember(config, tokens.accessToken);
  if (!check.ok) {
    await signOut(config, tokens.accessToken);
    return toLogin(request, check.reason === "not_member" ? "not_member" : "down", next);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(ACCESS_COOKIE, tokens.accessToken, cookieOptions(request, ACCESS_MAX_AGE));
  response.cookies.set(REFRESH_COOKIE, tokens.refreshToken, cookieOptions(request, REFRESH_MAX_AGE));
  response.cookies.set(PKCE_COOKIE, "", cookieOptions(request, 0));
  return response;
}
