import { NextResponse } from "next/server";
import { safeNextPath } from "@/lib/auth";
import {
  authorizeUrl,
  challengeFor,
  cookieOptions,
  newVerifier,
  packPkce,
  PKCE_COOKIE,
  PKCE_MAX_AGE,
  readSupabaseConfig,
} from "@/lib/supabase-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const config = readSupabaseConfig();
  if (!config) return NextResponse.redirect(new URL("/login", request.url), 303);

  const url = new URL(request.url);
  const next = safeNextPath(url.searchParams.get("next"));
  const verifier = newVerifier();
  const redirectTo = new URL("/auth/callback", url.origin).toString();

  const response = NextResponse.redirect(authorizeUrl(config, redirectTo, await challengeFor(verifier)), 303);
  response.cookies.set(PKCE_COOKIE, packPkce(verifier, next), cookieOptions(request, PKCE_MAX_AGE));
  return response;
}
