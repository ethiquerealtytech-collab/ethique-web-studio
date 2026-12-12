import { Suspense } from "react";
import { Board } from "@/components/Board";
import { readEnv } from "@/lib/env";
import { getBoardFeed } from "@/lib/feed";

export function BoardPage({
  view,
  searchParams,
}: {
  view: "all" | "attention" | "previews";
  searchParams: Promise<{ refresh?: string }>;
}) {
  return (
    <Suspense fallback={<BoardFallback />}>
      <BoardLoader view={view} searchParams={searchParams} />
    </Suspense>
  );
}

async function BoardLoader({
  view,
  searchParams,
}: {
  view: "all" | "attention" | "previews";
  searchParams: Promise<{ refresh?: string }>;
}) {
  const params = await searchParams;
  const fresh = params.refresh === "1";
  const feed = await getBoardFeed(fresh);
  return <Board feed={feed} view={view} fresh={fresh} showLock={Boolean(readEnv().password)} />;
}

function BoardFallback() {
  return (
    <main id="content" className="wrap">
      <p className="kicker">Dholera Work Board</p>
      <h1>Domains and what&apos;s happening</h1>
      <p className="muted" role="status">
        Loading the board…
      </p>
    </main>
  );
}
