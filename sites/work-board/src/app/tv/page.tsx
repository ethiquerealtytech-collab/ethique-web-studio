import type { Metadata } from "next";
import { Suspense } from "react";
import { TvBoard } from "@/components/TvBoard";
import { getTvData } from "@/lib/tv-feed";
import { PLANS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Wall screen",
  robots: { index: false, follow: false },
};

export default function TvPage({ searchParams }: { searchParams: Promise<{ refresh?: string }> }) {
  return (
    <Suspense
      fallback={
        <main id="content" className="tv">
          <p className="muted" role="status">
            Checking every website…
          </p>
        </main>
      }
    >
      <TvLoader searchParams={searchParams} />
    </Suspense>
  );
}

async function TvLoader({ searchParams }: { searchParams: Promise<{ refresh?: string }> }) {
  const params = await searchParams;
  const data = await getTvData(params.refresh === "1");
  return <TvBoard cards={data.cards} summary={data.summary} checkedAtIst={data.checkedAtIst} owners={PLANS.owners} />;
}
