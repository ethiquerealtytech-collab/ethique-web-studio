import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { safeNextPath } from "@/lib/auth";

export function GET(request: Request) {
  revalidateTag("work-board-feed", { expire: 0 });
  const next = safeNextPath(new URL(request.url).searchParams.get("next"));
  const destination = new URL(next, request.url);
  destination.searchParams.set("refresh", "1");
  return NextResponse.redirect(destination);
}
