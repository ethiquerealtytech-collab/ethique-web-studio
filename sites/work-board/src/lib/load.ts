import type { BoardFeed, Portfolio } from "../data/types";
import { buildFeed } from "./merge";
import { collectLive, type FetchLike } from "./sources";
import type { BoardEnv } from "./env";

export async function loadBoardData(options: {
  env: BoardEnv;
  snapshot: Portfolio;
  fetchImpl?: FetchLike;
  now?: number;
}): Promise<BoardFeed> {
  const fetchImpl = options.fetchImpl ?? ((input: string, init?: RequestInit) => fetch(input, init));
  const live = await collectLive(options.env, fetchImpl);
  return buildFeed({
    snapshot: options.snapshot,
    registry: live.registry,
    vercel: live.vercel,
    pulls: live.pulls,
    tokens: { github: Boolean(options.env.githubToken), vercel: Boolean(options.env.vercelToken) },
    now: options.now ?? Date.now(),
  });
}
