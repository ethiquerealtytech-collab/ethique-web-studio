"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isQuiet, type TvCard, type TvSummary } from "@/lib/tv";
import type { OwnerLine, PlanState } from "@/lib/plans";

const ROTATE_MS = 10_000;
const REFRESH_MS = 120_000;
const TAU = Math.PI * 2;
/** How many site names the ring shows at once, spread evenly round it. */
const RING_SLOTS = 7;

const uptimeText: Record<TvCard["uptime"]["state"], string> = {
  up: "Up",
  down: "Down",
  protected: "Behind login",
  unknown: "Not checked",
};

const stageText: Record<TvCard["stage"], string> = {
  live: "Live",
  preview: "Preview",
  none: "No URL yet",
};

function host(url: string | null) {
  return url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "No URL";
}

function deployText(card: TvCard) {
  const d = card.lastDeploy;
  if (!d) return "No deploy found";
  const state = d.state === "READY" ? "Ready" : d.state === "ERROR" ? "Failed" : "Building";
  return [state, d.branch, d.when].filter(Boolean).join(", ");
}

function domainText(card: TvCard) {
  if (!card.domain) return "No domain yet";
  if (card.domainDaysLeft === null) return `${card.domain}, expiry not known`;
  if (card.domainDaysLeft < 0) return `${card.domain}, expired ${-card.domainDaysLeft} days ago`;
  return `${card.domain}, expires in ${card.domainDaysLeft} days`;
}

const isAlarm = (c: TvCard) => c.uptime.state === "down" || c.lastDeploy?.state === "ERROR" || c.plan?.state === "action";

const planText: Record<PlanState, string> = {
  doing: "Doing now",
  waiting: "Waiting",
  calm: "Running fine",
  action: "Needs action now",
};

/** The card colour follows the worst news: alarm, then the plan state. */
function tone(card: TvCard): PlanState {
  if (isAlarm(card)) return "action";
  return card.plan?.state ?? "calm";
}

/**
 * The orbit angle eases toward the selected site, always the short way round.
 * The globe keeps a slow spin of its own. Both stop when motion is off.
 */
function useOrbit(index: number, count: number, still: boolean) {
  const [turn, setTurn] = useState(0); // orbit position, in sites
  const [spin, setSpin] = useState(0); // globe spin, in radians
  const target = useRef(0);
  const current = useRef(0);

  useEffect(() => {
    if (!count) return;
    // Pick the target closest to where the orbit is now, so it never spins the long way.
    const base = Math.round((current.current - index) / count) * count + index;
    target.current = base;
    if (still) {
      current.current = base;
      setTurn(base);
    }
  }, [index, count, still]);

  useEffect(() => {
    if (still) return;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      const diff = target.current - current.current;
      current.current += Math.abs(diff) < 0.001 ? diff : diff * Math.min(1, dt / 260);
      setTurn(current.current);
      setSpin((s) => (s + dt * 0.00012) % TAU);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still]);

  return { turn, spin };
}

/**
 * A live, scaled-down view of the site. Sites allow board.ethiquerealty.com in
 * frame-ancestors (swan-engine AGENTS.md); one that does not shows a blank frame.
 * It cannot be clicked or focused: the Open button above is the way in.
 */
function SitePreview({ url, name }: { url: string; name: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / PREVIEW_WIDTH);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <figure className="tv-preview" aria-label={`Live view of ${name}`}>
      <div className="tv-preview-box" ref={box}>
        <iframe
          key={url}
          src={url}
          title={`Live view of ${name}`}
          tabIndex={-1}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
          style={{ width: PREVIEW_WIDTH, height: PREVIEW_HEIGHT, transform: `scale(${scale})` }}
        />
      </div>
      <figcaption>Live view. Blank means the site blocks previews.</figcaption>
    </figure>
  );
}

const PREVIEW_WIDTH = 1280;
const PREVIEW_HEIGHT = 800;

type Group = "all" | "live" | "preview" | "down";

const GROUPS: Group[] = ["all", "live", "preview", "down"];

const groupText: Record<Group, string> = { all: "websites", live: "live sites", preview: "previews", down: "sites down" };

function inGroup(card: TvCard, group: Group) {
  if (group === "live") return card.stage === "live";
  if (group === "preview") return card.stage === "preview";
  if (group === "down") return card.uptime.state === "down";
  return true;
}

export type TvLeads = { today: number; week: number; bySite: Record<string, { today: number; week: number }> } | null;

export function TvBoard({ cards: allCards, summary, checkedAtIst, owners, leads = null }: { cards: TvCard[]; summary: TvSummary; checkedAtIst: string; owners: OwnerLine[]; leads?: TvLeads }) {
  // Tapping a total (Sites, Live, Preview, Down) shows only that group. ?show=live keeps it after a reload.
  const [group, setGroupState] = useState<Group>("all");
  useEffect(() => {
    const show = new URLSearchParams(window.location.search).get("show") as Group | null;
    if (show && GROUPS.includes(show)) setGroupState(show);
  }, []);
  const cards = useMemo(() => {
    const picked = allCards.filter((c) => inGroup(c, group));
    return picked.length ? picked : allCards;
  }, [allCards, group]);
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = cards.length;

  // People who ask for less motion get a still globe and start paused. Play still works.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    if (mq.matches) setPaused(true);
  }, []);

  const setGroup = useCallback((next: Group) => {
    setGroupState(next);
    setIndex(0);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("show");
    else url.searchParams.set("show", next);
    window.history.replaceState(null, "", url);
  }, []);

  const step = useCallback((by: number) => setIndex((i) => (count ? (i + by + count) % count : 0)), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => step(1), ROTATE_MS);
    return () => clearInterval(t);
  }, [paused, count, step]);

  useEffect(() => {
    const t = setInterval(() => router.refresh(), REFRESH_MS);
    return () => clearInterval(t);
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("button,a,input")) return;
      if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const { turn, spin } = useOrbit(index, count, reduced || paused);
  const card = cards.at(index % Math.max(count, 1));
  const alarm = card ? isAlarm(card) : false;
  const cardTone = card ? tone(card) : "calm";

  // Globe drawing: a sphere with meridians and parallels in a 400 x 400 box.
  const R = 150;
  const meridians = [0, 1, 2, 3, 4, 5].map((k) => Math.abs(Math.cos(spin + (k * Math.PI) / 6)) * R);
  const parallels = [-0.66, -0.33, 0, 0.33, 0.66].map((f) => ({ y: 200 + f * R, rx: Math.sqrt(1 - f * f) * R }));

  return (
    <main id="content" className="tv">
      <div className="tv-sky" aria-hidden="true" />

      <header className="tv-top">
        <div className="tv-title">
          <h1>Company websites</h1>
          <p>
            Checked {checkedAtIst}. {summary.mode === "live" ? "Live data from Vercel and GitHub." : "Snapshot data. Add the API tokens for live data."}
          </p>
        </div>
        <div className="tv-totals" role="group" aria-label="Show a group of sites">
          {([
            ["all", "Sites", summary.total, ""],
            ["live", "Live", summary.live, " tv-ok"],
            ["preview", "Preview", summary.preview, ""],
            ["down", "Down", summary.down, summary.down ? " tv-bad" : ""],
          ] as [Group, string, number, string][]).map(([g, label, n, cls]) => (
            <button
              key={g}
              type="button"
              className={`tv-glass tv-total${g === "down" && summary.down ? " tv-glass-bad" : ""}`}
              aria-pressed={group === g}
              disabled={g === "down" && !summary.down}
              onClick={() => setGroup(group === g ? "all" : g)}
            >
              <span className="tv-total-label">{label}</span>
              <span className={`tv-total-n${cls}`}>{n}</span>
            </button>
          ))}
          <div className="tv-glass tv-off"><span className="tv-total-label">Visitors today</span><span className="tv-total-n">Not set up</span></div>
          {leads ? (
            <div className="tv-glass" title="WhatsApp and Call taps on our sites, since midnight India time">
              <span className="tv-total-label">Leads today</span>
              <span className="tv-total-n">{leads.today}<span className="tv-ms"> {leads.week} in 7 days</span></span>
            </div>
          ) : (
            <div className="tv-glass tv-off"><span className="tv-total-label">Leads today</span><span className="tv-total-n">Not connected</span></div>
          )}
        </div>
      </header>

      <div className="tv-body">
        <div className="tv-stage">
          <svg className="tv-globe" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <radialGradient id="tv-globe-fill" cx="38%" cy="32%" r="75%">
                <stop offset="0" stopColor="#bfe3ff" stopOpacity="0.28" />
                <stop offset="0.55" stopColor="#5b8cff" stopOpacity="0.10" />
                <stop offset="1" stopColor="#0b1020" stopOpacity="0.05" />
              </radialGradient>
              <radialGradient id="tv-globe-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0.6" stopColor={alarm ? "#ff5d63" : "#6fa8ff"} stopOpacity="0" />
                <stop offset="1" stopColor={alarm ? "#ff5d63" : "#6fa8ff"} stopOpacity="0.22" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="200" r={R + 26} fill="url(#tv-globe-glow)" />
            <circle cx="200" cy="200" r={R} fill="url(#tv-globe-fill)" stroke="rgba(190,220,255,0.35)" strokeWidth="1.2" />
            <g fill="none" stroke="rgba(190,220,255,0.22)" strokeWidth="1">
              {meridians.map((rx, k) => (
                <ellipse key={`m${k}`} cx="200" cy="200" rx={Math.max(rx, 0.5)} ry={R} />
              ))}
              {parallels.map((p, k) => (
                <ellipse key={`p${k}`} cx="200" cy={p.y} rx={p.rx} ry={p.rx * 0.18} />
              ))}
            </g>
            <ellipse cx="160" cy="140" rx="46" ry="26" fill="rgba(255,255,255,0.10)" transform="rotate(-28 160 140)" />
            <text x="200" y="196" textAnchor="middle" className="tv-globe-num">{group === "all" ? summary.live : cards.length}</text>
            <text x="200" y="226" textAnchor="middle" className="tv-globe-cap">{group === "all" ? "live sites" : groupText[group]}</text>
          </svg>

          <svg className="tv-ring" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="500" cy="200" rx="498" ry="198" fill="none" stroke="rgba(190,220,255,0.25)" strokeWidth="1.2" strokeDasharray="2 7" />
          </svg>

          <ol className="tv-orbit" aria-label="All websites">
            {cards.map((c, i) => {
              // Seven names at most, spread evenly round the whole ring, so labels never sit on each other.
              const half = Math.max(count, 1) / 2;
              let d = i - turn;
              d = ((((d + half) % count) + count) % count) - half;
              const shown = Math.abs(d) < RING_SLOTS / 2;
              const a = (TAU * d) / RING_SLOTS;
              const depth = (Math.cos(a) + 1) / 2; // 1 at the front, 0 at the back
              const fade = shown ? Math.min(1, (RING_SLOTS / 2 - Math.abs(d)) * 1.6) : 0;
              const style = {
                left: `${50 + Math.sin(a) * 44}%`,
                top: `${50 + Math.cos(a) * 38}%`,
                transform: `translate(-50%, -50%) scale(${0.78 + depth * 0.27})`,
                opacity: fade * (0.45 + depth * 0.55),
                zIndex: Math.round(depth * 100),
                visibility: shown ? ("visible" as const) : ("hidden" as const),
              };
              return (
                <li key={c.id} style={style} className="tv-node-wrap">
                  <button
                    type="button"
                    className={`tv-node tv-node-${c.uptime.state}${isAlarm(c) ? " tv-node-alarm" : ""}${isQuiet(c) ? " tv-node-quiet" : ""}${i === index ? " tv-node-on" : ""}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => setIndex(i)}
                  >
                    <span className="tv-dot" aria-hidden="true" />
                    <span className="tv-node-label">{c.name}</span>
                    <span className="sr-only">, {uptimeText[c.uptime.state]}{isQuiet(c) ? `, no change for ${c.quietDays} days` : ""}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {card ? (
          <section className={`tv-card tv-glass tv-tone-${cardTone}${isQuiet(card) ? " tv-quiet" : ""}`} aria-labelledby="tv-card-name" key={card.id}>
            <p className="tv-pos">
              {index + 1} of {count}
              <span className={`tv-flag tv-flag-${cardTone}`}>{planText[cardTone]}</span>
              {isQuiet(card) ? <span className="tv-flag tv-flag-quiet">No change for {card.quietDays} days</span> : null}
            </p>
            <h2 id="tv-card-name">{card.name}</h2>
            <p className="tv-host">
              {card.url ? (
                <a href={card.url} target="_blank" rel="noreferrer noopener">
                  {host(card.url)}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                host(card.url)
              )}
            </p>
            {card.url ? (
              <p className="tv-open">
                <a className="tv-open-btn" href={card.url} target="_blank" rel="noreferrer noopener">
                  {card.stage === "live" ? "Open the live site" : "Open the preview"}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}
            {card.plan ? (
              <dl className="tv-plan">
                <div><dt>Owner</dt><dd>{card.plan.owner}</dd></div>
                <div><dt>Now</dt><dd>{card.plan.now}</dd></div>
                <div><dt>Next</dt><dd>{card.plan.next}</dd></div>
                <div><dt>Waiting on</dt><dd className={card.plan.waitingOn ? "tv-wait" : "tv-dim"}>{card.plan.waitingOn ?? "Nothing"}</dd></div>
              </dl>
            ) : (
              <p className="tv-plan tv-dim">No plan written yet. Add a row in src/data/plans.json.</p>
            )}
            <div className="tv-lower">
              <dl className="tv-facts">
                <div>
                  <dt>Status</dt>
                  <dd className={`tv-up tv-up-${card.uptime.state}`}>
                    {uptimeText[card.uptime.state]}
                    {card.uptime.ms !== null ? <span className="tv-ms"> {card.uptime.ms} ms</span> : null}
                  </dd>
                </div>
                <div><dt>Stage</dt><dd>{stageText[card.stage]}</dd></div>
                {leads ? (
                  <div>
                    <dt>Leads</dt>
                    <dd>{leads.bySite[card.site ?? ""]?.today ?? 0} today<span className="tv-ms"> {leads.bySite[card.site ?? ""]?.week ?? 0} in 7 days</span></dd>
                  </div>
                ) : null}
                <div className="tv-wide"><dt>Last deploy</dt><dd className={card.lastDeploy?.state === "ERROR" ? "tv-bad" : undefined}>{deployText(card)}</dd></div>
                <div className="tv-wide">
                  <dt>Domain</dt>
                  <dd className={card.domainDaysLeft !== null && card.domainDaysLeft < 30 ? "tv-bad" : undefined}>{domainText(card)}</dd>
                </div>
              </dl>
              {card.url ? <SitePreview url={card.url} name={card.name} /> : null}
            </div>
            <div className="tv-progress" aria-hidden="true">
              <span key={`${index}-${paused}`} className={paused ? "tv-progress-paused" : undefined} />
            </div>
          </section>
        ) : (
          <p className="tv-card tv-glass">No company websites found in the feed.</p>
        )}
      </div>

      {owners.length ? (
        <section className="tv-strip tv-glass" aria-label="Who is doing what">
          {owners.map((o) => (
            <p key={o.owner}>
              <b>{o.owner}</b> {o.doing}
            </p>
          ))}
        </section>
      ) : null}

      <nav className="tv-controls" aria-label="Wall screen controls">
        <button type="button" className="tv-glass" onClick={() => step(-1)}>Previous</button>
        <button type="button" className="tv-glass" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" className="tv-glass" onClick={() => step(1)}>Next</button>
        <Link className="tv-glass" href="/">Back to the board</Link>
      </nav>
    </main>
  );
}
