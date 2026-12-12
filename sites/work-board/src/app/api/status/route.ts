import { connection } from "next/server";
import { readEnv } from "@/lib/env";
import { getBoardFeed } from "@/lib/feed";
import { handleStatusRequest } from "@/lib/status";

export async function GET(request: Request) {
  await connection();
  const env = readEnv();
  return handleStatusRequest(request, {
    token: env.statusToken,
    load: (refresh) => getBoardFeed(refresh),
  });
}
