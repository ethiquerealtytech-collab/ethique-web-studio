import { NextResponse } from "next/server";
import { passwordsMatch, safeNextPath, SESSION_COOKIE, SESSION_MAX_AGE, sessionToken } from "@/lib/auth";
import { readEnv } from "@/lib/env";

function secureCookie(request: Request): boolean {
  return new URL(request.url).protocol === "https:";
}

export async function POST(request: Request) {
  const password = readEnv().password;
  const form = await request.formData();
  const next = safeNextPath(String(form.get("next") ?? "/"));
  if (!password) return NextResponse.redirect(new URL("/", request.url), 303);

  const submitted = String(form.get("password") ?? "");
  if (!(await passwordsMatch(submitted, password))) {
    const url = new URL("/login", request.url);
    url.searchParams.set("error", "1");
    if (next !== "/") url.searchParams.set("next", next);
    return NextResponse.redirect(url, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(SESSION_COOKIE, await sessionToken(password), {
    httpOnly: true,
    sameSite: "lax",
    secure: secureCookie(request),
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
