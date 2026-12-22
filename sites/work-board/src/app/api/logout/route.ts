import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";
import { ACCESS_COOKIE, cookieOptions, readSupabaseConfig, REFRESH_COOKIE, signOut } from "@/lib/supabase-auth";

export async function POST(request: NextRequest) {
  const config = readSupabaseConfig();
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  if (config && accessToken) await signOut(config, accessToken);

  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  for (const name of [SESSION_COOKIE, ACCESS_COOKIE, REFRESH_COOKIE]) {
    response.cookies.set(name, "", cookieOptions(request, 0));
  }
  return response;
}
