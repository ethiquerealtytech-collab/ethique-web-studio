import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { TvBoard } from "@/components/TvBoard";
import { getTvData } from "@/lib/tv-feed";
import { PLANS } from "@/lib/plans";
import { countLeads, fetchLeadRows } from "@/lib/leads";
import { ACCESS_COOKIE, readSupabaseConfig } from "@/lib/supabase-auth";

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
  // Lead taps are read with the viewer's own session, so row level security decides who sees them.
  const config = readSupabaseConfig();
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  const now = Date.now();
  const rows = config ? await fetchLeadRows(config, token, now) : null;
  const counts = rows ? countLeads(rows, now) : null;
  const leads = counts ? { today: counts.today, week: counts.week, bySite: Object.fromEntries(counts.bySite) } : null;
  return <TvBoard cards={data.cards} summary={data.summary} checkedAtIst={data.checkedAtIst} owners={PLANS.owners} leads={leads} />;
}
