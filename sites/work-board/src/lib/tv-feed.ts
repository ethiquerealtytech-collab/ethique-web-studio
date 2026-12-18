import { cacheLife, cacheTag } from "next/cache";
import { getBoardFeed } from "./feed";
import { buildTvCards, checkUrlFor, isCompanyWebsite, summarize, type TvCard, type TvSummary, type Uptime } from "./tv";
import { checkAll } from "./uptime";

const realFetch = (input: string, init?: RequestInit) => fetch(input, init);

/**
 * Uptime results are cached for about a minute, keyed by the URL list,
 * so a wall screen that refreshes every 2 minutes does not hammer the sites.
 */
async function uptimeCached(key: string): Promise<[string, Uptime][]> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 240 });
  cacheTag("work-board-uptime");
  const urls = key.split("\n").filter(Boolean);
  return [...(await checkAll(urls, realFetch))];
}

export async function getTvData(refresh: boolean): Promise<{ cards: TvCard[]; summary: TvSummary; checkedAtIst: string }> {
  const feed = await getBoardFeed(refresh);
  const urls = feed.projects
    .filter(isCompanyWebsite)
    .map((p) => checkUrlFor(p).url)
    .filter((u): u is string => Boolean(u))
    .sort();
  const pairs = refresh ? [...(await checkAll(urls, realFetch))] : await uptimeCached(urls.join("\n"));
  const now = Date.now();
  const cards = buildTvCards(feed, new Map(pairs), now);
  const checkedAtIst = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now) + " IST";
  return { cards, summary: summarize(cards, feed), checkedAtIst };
}
