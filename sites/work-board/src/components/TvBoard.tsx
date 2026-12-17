"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { TvCard, TvSummary } from "@/lib/tv";

const ROTATE_MS = 10_000;
const REFRESH_MS = 120_000;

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

export function TvBoard({ cards, summary, checkedAtIst }: { cards: TvCard[]; summary: TvSummary; checkedAtIst: string }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = cards.length;

  // People who ask for less motion start paused. They can still press Play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  const step = useCallback((by: number) => setIndex((i) => (count ? (i + by + count) % count : 0)), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setInterval(() => step(1), ROTATE_MS);
    return () => clearInterval(t);
  }, [paused, count, step]);

  // Fresh data every 2 minutes, without a full page reload.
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

  const card = cards.at(index % Math.max(count, 1));
  const alarm = card ? card.uptime.state === "down" || card.lastDeploy?.state === "ERROR" : false;

  return (
    <main id="content" className="tv">
      <header className="tv-top">
        <div className="tv-title">
          <h1>Company websites</h1>
          <p className="muted">
            Checked {checkedAtIst}. {summary.mode === "live" ? "Live data from Vercel and GitHub." : "Snapshot data. Add the API tokens for live data."}
          </p>
        </div>
        <dl className="tv-totals">
          <div><dt>Sites</dt><dd>{summary.total}</dd></div>
          <div><dt>Live</dt><dd>{summary.live}</dd></div>
          <div><dt>Preview</dt><dd>{summary.preview}</dd></div>
          <div className={summary.down ? "tv-bad" : undefined}><dt>Down</dt><dd>{summary.down}</dd></div>
          <div className="tv-off"><dt>Visitors today</dt><dd>Not set up</dd></div>
          <div className="tv-off"><dt>Leads today</dt><dd>Not connected</dd></div>
        </dl>
      </header>

      {card ? (
        <section className={`tv-card${alarm ? " tv-card-alarm" : ""}`} aria-labelledby="tv-card-name">
          <p className="tv-pos">
            {index + 1} of {count}
            {alarm ? <span className="tv-flag">Needs action now</span> : null}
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
          <dl className="tv-facts">
            <div>
              <dt>Status</dt>
              <dd className={`tv-up tv-up-${card.uptime.state}`}>
                {uptimeText[card.uptime.state]}
                {card.uptime.ms !== null ? <span className="muted"> ({card.uptime.ms} ms)</span> : null}
              </dd>
            </div>
            <div><dt>Stage</dt><dd>{stageText[card.stage]}{card.phase !== null ? `, phase ${card.phase}` : ""}</dd></div>
            <div><dt>Last deploy</dt><dd className={card.lastDeploy?.state === "ERROR" ? "tv-bad" : undefined}>{deployText(card)}</dd></div>
            <div>
              <dt>Domain</dt>
              <dd className={card.domainDaysLeft !== null && card.domainDaysLeft < 30 ? "tv-bad" : undefined}>{domainText(card)}</dd>
            </div>
            <div><dt>Open pull requests</dt><dd>{card.openPulls}</dd></div>
            <div><dt>Visitors and leads</dt><dd className="muted">Not set up yet</dd></div>
          </dl>
        </section>
      ) : (
        <p className="muted">No company websites found in the feed.</p>
      )}

      <nav className="tv-controls" aria-label="Wall screen controls">
        <button type="button" onClick={() => step(-1)}>Previous</button>
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" onClick={() => step(1)}>Next</button>
        <Link href="/">Back to the board</Link>
      </nav>

      <ol className="tv-rail" aria-label="All websites">
        {cards.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={`tv-chip tv-chip-${c.uptime.state}${i === index ? " tv-chip-on" : ""}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
            >
              <span className="tv-dot" aria-hidden="true" />
              {c.name}
              <span className="sr-only">, {uptimeText[c.uptime.state]}</span>
            </button>
          </li>
        ))}
      </ol>
    </main>
  );
}
