/**
 * Lead taps for the wall screen. Each site's analytics.js writes one row to
 * Supabase public.lead_clicks when someone taps WhatsApp or Call. Row level
 * security lets only signed-in board members read them, so the TV page reads
 * with the viewer's own access token. Counting is pure and tested.
 */

export type LeadRow = { site: string; created_at: string };

export type LeadCounts = {
  /** Taps since midnight India time, all sites. */
  today: number;
  /** Taps in the last 7 days, all sites. */
  week: number;
  bySite: Map<string, { today: number; week: number }>;
};

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/** Midnight today in India time, as a UTC timestamp. */
export function istMidnight(now: number): number {
  const ist = now + IST_OFFSET_MS;
  return ist - (ist % 86_400_000) - IST_OFFSET_MS;
}

export function countLeads(rows: LeadRow[], now: number): LeadCounts {
  const dayStart = istMidnight(now);
  const weekStart = now - 7 * 86_400_000;
  const bySite = new Map<string, { today: number; week: number }>();
  let today = 0;
  let week = 0;
  for (const row of rows) {
    const t = Date.parse(row.created_at);
    if (!Number.isFinite(t) || t < weekStart || t > now + 60_000) continue;
    const entry = bySite.get(row.site) ?? { today: 0, week: 0 };
    entry.week += 1;
    week += 1;
    if (t >= dayStart) {
      entry.today += 1;
      today += 1;
    }
    bySite.set(row.site, entry);
  }
  return { today, week, bySite };
}

/**
 * The slug a site writes as SITE in analytics.js, from its Vercel project name:
 * "swan-engine-dholera-price-index" -> "dholera-price-index",
 * "dholera-sites-plot-tax" -> "dholera-plot-tax".
 */
export function siteSlugFor(vercelProject: string | null | undefined): string | null {
  if (!vercelProject) return null;
  if (vercelProject.startsWith("swan-engine-")) return vercelProject.slice("swan-engine-".length);
  if (vercelProject.startsWith("dholera-sites-")) return `dholera-${vercelProject.slice("dholera-sites-".length)}`;
  return vercelProject;
}

/** Reads the last 7 days of taps. Returns null when the viewer cannot read them or Supabase does not answer. */
export async function fetchLeadRows(
  config: { url: string; key: string },
  accessToken: string | undefined,
  now: number,
  fetcher: typeof fetch = fetch,
): Promise<LeadRow[] | null> {
  if (!accessToken) return null;
  const since = new Date(now - 7 * 86_400_000).toISOString();
  try {
    const res = await fetcher(
      `${config.url}/rest/v1/lead_clicks?select=site,created_at&created_at=gte.${encodeURIComponent(since)}&order=created_at.desc&limit=5000`,
      { headers: { apikey: config.key, authorization: `Bearer ${accessToken}` }, cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as unknown;
    if (!Array.isArray(rows)) return null;
    return rows.filter((r): r is LeadRow => Boolean(r) && typeof r.site === "string" && typeof r.created_at === "string");
  } catch {
    return null;
  }
}
