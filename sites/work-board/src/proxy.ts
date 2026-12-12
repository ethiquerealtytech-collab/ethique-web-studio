import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isPublicBoardPath, safeEqual, SESSION_COOKIE, sessionToken } from "@/lib/auth";
import { readEnv } from "@/lib/env";

export async function proxy(request: NextRequest) {
  const password = readEnv().password;
  if (!password) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (isPublicBoardPath(pathname)) return NextResponse.next();

  const expected = await sessionToken(password);
  const got = request.cookies.get(SESSION_COOKIE)?.value ?? "";
  if (await safeEqual(got, expected)) return NextResponse.next();

  const login = request.nextUrl.clone();
  login.pathname = "/login";
  login.search = "";
  const next = `${pathname}${request.nextUrl.search}`;
  if (next !== "/") login.searchParams.set("next", next);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg|apple-touch-icon.png|robots.txt|login|api/login|api/status).*)",
  ],
};
