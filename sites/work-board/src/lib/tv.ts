import type { BoardFeed, BoardProject, Domain, PreviewDeploy } from "../data/types";
import { siteSlugFor } from "./leads";
import { planFor, type SitePlan } from "./plans";

/**
 * Data for the /tv wall screen: one card per company website, with the
 * worst news first. Pure functions only, so they can be tested without
 * the network. The uptime check lives in uptime.ts.
 */

export type Uptime = {
  state: "up" | "down" | "protected" | "unknown";
  httpStatus: number | null;
  ms: number | null;
};

export type TvCard = {
  id: string;
  name: string;
  /** "live" has a production URL, "preview" only a preview URL, "none" neither. */
  stage: "live" | "preview" | "none";
  url: string | null;
  uptime: Uptime;
  phase: number | null;
  lastDeploy: { state: string; when: string | null; branch: string | null } | null;
  domain: string | null;
  domainExpires: string | null;
  /** Days until the domain expires. Negative means it already passed. */
  domainDaysLeft: number | null;
  openPulls: number;
  attention: string | null;
  /** Who works on this site and what comes next, from src/data/plans.json. */
  plan: SitePlan | null;
  /** Days since the plan row or the site last changed, when work is open (doing or waiting). */
  quietDays: number | null;
  /** The SITE slug its analytics.js writes to lead_clicks, e.g. "dholera-price-index". */
  site: string | null;
};

/** Open work with no plan change and no deploy for this many days turns grey on the wall. */
export const QUIET_AFTER_DAYS = 3;

/** Vercel projects that are company websites: swan-engine, and dholera-sites since swan-engine hit 25 projects. */
export const SITE_PREFIXES = ["swan-engine-", "dholera-sites-"];
export function isSiteProjectName(name: string | null | undefined): boolean {
  return Boolean(name && SITE_PREFIXES.some((p) => name.startsWith(p)));
}

export type TvSummary = {
  total: number;
  live: number;
  preview: number;
  down: number;
  generatedAtIst: string;
  mode: "live" | "snapshot";
};

/** Internal tools and legacy rows are not company websites. */
const NOT_A_WEBSITE = new Set(["work-board", "sunil-work-tracker", "ethique-realty-seven"]);

export function isCompanyWebsite(project: BoardProject): boolean {
  if (NOT_A_WEBSITE.has(project.id) || (project.vercelProject && NOT_A_WEBSITE.has(project.vercelProject))) return false;
  if (project.scope === "legacy" || project.scope === "separate") return false;
  if (project.scope === "public") return true;
  // New sites show up from Vercel before the registry knows them.
  return isSiteProjectName(project.vercelProject);
}

function latestReadyPreview(previews: PreviewDeploy[]): PreviewDeploy | null {
  const ready = previews.filter((p) => p.state === "READY" && p.url);
  ready.sort((a, b) => (b.deployedAt ?? "").localeCompare(a.deployedAt ?? ""));
  return ready.at(0) ?? null;
}

function withHttps(url: string): string {
  return /^https?:\/\//.test(url) ? url : `https://${url}`;
}

/** Only a real domain counts as live. A *.vercel.app address is still a preview for the team. */
export function isVercelHost(url: string): boolean {
  return /^(https?:\/\/)?[^/]+\.vercel\.app(\/|$)/i.test(url);
}

export function checkUrlFor(project: BoardProject): { url: string | null; stage: TvCard["stage"] } {
  const preview = latestReadyPreview(project.previews);
  if (project.liveUrl && !isVercelHost(project.liveUrl)) return { url: withHttps(project.liveUrl), stage: "live" };
  // No real domain yet: the newest ready branch preview is what the team should open, not an old main build.
  if (preview?.url) return { url: withHttps(preview.url), stage: "preview" };
  if (project.liveUrl) return { url: withHttps(project.liveUrl), stage: "preview" };
  if (project.previewUrl) return { url: withHttps(project.previewUrl), stage: "preview" };
  return { url: null, stage: "none" };
}

function hostOf(url: string | null): string | null {
  if (!url) return null;
  return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
}

function findDomain(project: BoardProject, domains: Domain[]): Domain | null {
  const hosts = [project.customDomain, hostOf(project.liveUrl)].filter(Boolean) as string[];
  for (const host of hosts) {
    const bare = host.replace(/^www\./, "");
    const hit = domains.find((d) => d.domain === bare);
    if (hit) return hit;
  }
  return domains.find((d) => d.vercelProject && d.vercelProject === project.vercelProject) ?? null;
}

export function daysUntil(isoDate: string | null, now: number): number | null {
  if (!isoDate) return null;
  const t = Date.parse(isoDate);
  if (!Number.isFinite(t)) return null;
  return Math.floor((t - now) / 86_400_000);
}

/** "swan-engine-dholera-lothal-trip" reads as "Dholera lothal trip", "dholera-sites-plot-tax" as "Dholera plot tax". Domains stay as they are. */
export function displayName(name: string): string {
  let rest: string;
  if (name.startsWith("swan-engine-")) rest = name.slice("swan-engine-".length);
  else if (name.startsWith("dholera-sites-")) rest = `dholera-${name.slice("dholera-sites-".length)}`;
  else return name;
  const words = rest.split("-").filter(Boolean).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Days since the newest of the plan date and the last deploy. Null when the work is calm, has no plan, or no date. */
export function quietDaysFor(plan: SitePlan | null, lastDeployAt: string | null, now: number): number | null {
  if (!plan || (plan.state !== "doing" && plan.state !== "waiting")) return null;
  const times = [plan.updated, lastDeployAt].map((d) => (d ? Date.parse(d) : NaN)).filter(Number.isFinite);
  if (!times.length) return null;
  return Math.max(0, Math.floor((now - Math.max(...times)) / 86_400_000));
}

export function isQuiet(card: TvCard): boolean {
  return card.quietDays !== null && card.quietDays >= QUIET_AFTER_DAYS;
}

const UNKNOWN: Uptime = { state: "unknown", httpStatus: null, ms: null };

export function buildTvCards(feed: BoardFeed, uptime: Map<string, Uptime>, now: number): TvCard[] {
  const cards = feed.projects.filter(isCompanyWebsite).map((project): TvCard => {
    const { url, stage } = checkUrlFor(project);
    const domain = findDomain(project, feed.domains);
    const newest = latestReadyPreview(project.previews);
    const fromMain = Boolean(project.production && (stage === "live" || !newest));
    const deploy = fromMain && project.production
      ? { state: project.production.state, when: project.production.deployedAtIst, branch: "main" }
      : (() => {
          const p = newest ?? project.previews.at(0) ?? null;
          return p ? { state: p.state, when: p.deployedAtIst, branch: p.branch } : null;
        })();
    const deployAt = fromMain ? project.production?.deployedAt ?? null : (newest ?? project.previews.at(0))?.deployedAt ?? null;
    const plan = planFor([project.vercelProject, project.id]);
    return {
      id: project.id,
      name: displayName(project.name),
      stage,
      url,
      uptime: (url && uptime.get(url)) || UNKNOWN,
      phase: project.phase,
      lastDeploy: deploy,
      domain: domain?.domain ?? project.customDomain ?? null,
      domainExpires: domain?.expires ?? null,
      domainDaysLeft: daysUntil(domain?.expires ?? null, now),
      openPulls: project.pullRequests.length,
      attention: project.attention,
      plan,
      quietDays: quietDaysFor(plan, deployAt, now),
      site: siteSlugFor(project.vercelProject ?? project.id),
    };
  });
  return sortCards(cards);
}

/** Down first, then live sites with trouble, then live sites, then previews (trouble first). */
export function sortCards(cards: TvCard[]): TvCard[] {
  const rank = (c: TvCard) => {
    if (c.uptime.state === "down") return 0;
    const failed = c.lastDeploy?.state === "ERROR" || c.plan?.state === "action";
    const expiring = c.domainDaysLeft !== null && c.domainDaysLeft < 30;
    if (c.stage === "live") return failed || expiring ? 1 : 2;
    if (c.stage === "preview") return failed ? 3 : 4;
    return 5;
  };
  return [...cards].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

export function summarize(cards: TvCard[], feed: BoardFeed): TvSummary {
  return {
    total: cards.length,
    live: cards.filter((c) => c.stage === "live").length,
    preview: cards.filter((c) => c.stage === "preview").length,
    down: cards.filter((c) => c.uptime.state === "down").length,
    generatedAtIst: feed.generatedAtIst,
    mode: feed.mode,
  };
}

/** A card needs a red mark when the site is down or its last deploy failed. */
export function isAlarm(card: TvCard): boolean {
  return card.uptime.state === "down" || card.lastDeploy?.state === "ERROR" || card.plan?.state === "action";
}
