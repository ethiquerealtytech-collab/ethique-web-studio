import assert from "node:assert/strict";
import test from "node:test";
import { countLeads, fetchLeadRows, istMidnight, siteSlugFor } from "./leads";

// 27 Dec 2026, 17:30 India time = 12:00 UTC.
const NOW = Date.UTC(2026, 11, 27, 12, 0, 0);

test("today starts at midnight India time", () => {
  assert.equal(new Date(istMidnight(NOW)).toISOString(), "2026-12-26T18:30:00.000Z");
});

test("taps are counted per site for today and the last 7 days", () => {
  const c = countLeads(
    [
      { site: "dholera-price-index", created_at: "2026-12-27T05:00:00Z" },
      { site: "dholera-price-index", created_at: "2026-12-26T19:00:00Z" },
      { site: "dholera-price-index", created_at: "2026-12-26T18:00:00Z" },
      { site: "dholerafraud", created_at: "2026-12-22T10:00:00Z" },
      { site: "dholerafraud", created_at: "2026-12-10T10:00:00Z" },
      { site: "dholerafraud", created_at: "not a date" },
    ],
    NOW,
  );
  assert.equal(c.today, 2, "18:00 UTC on 26 Dec is 23:30 India time, so yesterday");
  assert.equal(c.week, 4, "10 Dec is older than 7 days");
  assert.deepEqual(c.bySite.get("dholera-price-index"), { today: 2, week: 3 });
  assert.deepEqual(c.bySite.get("dholerafraud"), { today: 0, week: 1 });
});

test("Vercel project names map to the SITE slug in analytics.js", () => {
  assert.equal(siteSlugFor("swan-engine-dholera-price-index"), "dholera-price-index");
  assert.equal(siteSlugFor("swan-engine-dholerafraud"), "dholerafraud");
  assert.equal(siteSlugFor("dholera-sites-plot-tax"), "dholera-plot-tax");
  assert.equal(siteSlugFor(null), null);
});

test("no session or a refused read means no numbers, not zero", async () => {
  const config = { url: "https://x.supabase.co", key: "k" };
  assert.equal(await fetchLeadRows(config, undefined, NOW), null);
  const refused = (async () => new Response("no", { status: 401 })) as typeof fetch;
  assert.equal(await fetchLeadRows(config, "t", NOW, refused), null);
  let seen = "";
  const ok = (async (url: string | URL | Request, init?: RequestInit) => {
    seen = `${url} ${JSON.stringify(init?.headers)}`;
    return new Response(JSON.stringify([{ site: "a", created_at: "2026-12-27T01:00:00Z" }, { bad: 1 }]), { status: 200 });
  }) as typeof fetch;
  const rows = await fetchLeadRows(config, "t", NOW, ok);
  assert.deepEqual(rows, [{ site: "a", created_at: "2026-12-27T01:00:00Z" }]);
  assert.match(seen, /lead_clicks\?select=site,created_at/);
  assert.match(seen, /Bearer t/);
});
