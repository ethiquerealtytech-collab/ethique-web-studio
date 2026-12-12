import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";
import portfolio from "../data/portfolio.json";
import type { BoardFeed, Portfolio } from "../data/types";
import { readEnv } from "./env";
import { loadBoardData } from "./load";

const snapshot = portfolio as Portfolio;

async function loadFresh(): Promise<BoardFeed> {
  return loadBoardData({ env: readEnv(), snapshot, now: Date.now() });
}

/**
 * Expire is under 5 minutes so Next does not bake this into the build.
 * The first request reads runtime env. Later requests reuse it for about 2 minutes.
 * `sourceKey` is part of the cache key so adding a token does not keep serving the snapshot entry.
 */
async function loadCached(sourceKey: string): Promise<BoardFeed> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 120, expire: 240 });
  cacheTag("work-board-feed");
  cacheTag(`work-board-feed-${sourceKey}`);
  return loadFresh();
}

export async function getBoardFeed(refresh: boolean): Promise<BoardFeed> {
  await connection();
  if (refresh) return loadFresh();
  const env = readEnv();
  const sourceKey = `${env.githubToken ? "gh" : "no-gh"}:${env.vercelToken ? "vc" : "no-vc"}:${env.vercelTeamId}`;
  return loadCached(sourceKey);
}
