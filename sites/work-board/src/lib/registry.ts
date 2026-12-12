import type { Attention, BoardBot, Owner } from "../data/types";

export type RegistrySite = {
  id: string;
  phase: number | null;
  primaryDomain: string | null;
  dnsStatus: string | null;
  repoName: string | null;
  repoPath: string | null;
  vercelProject: string | null;
  productionUrl: string | null;
  latestPreviewUrl: string | null;
  vercelStatus: string | null;
  ownerHuman: string | null;
  notes: string | null;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function asString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function asPhase(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function asOwner(value: string | null): Owner | null {
  if (value === "Sunil" || value === "Vaibhav" || value === "bot") return value;
  return null;
}

export function attentionFromDns(status: string | null): Attention | null {
  if (status === "drift") return "dns";
  if (status === "missing") return "missing";
  if (status === "check") return "check";
  return null;
}

export function parseRegistrySites(value: unknown): RegistrySite[] | null {
  const root = asRecord(value);
  if (!root || !Array.isArray(root.sites)) return null;
  const sites: RegistrySite[] = [];
  for (const entry of root.sites) {
    const site = asRecord(entry);
    if (!site) continue;
    const id = asString(site.id);
    if (!id) continue;
    const domains = asRecord(site.domains);
    const repo = asRecord(site.repo);
    const vercel = asRecord(site.vercel);
    const owners = asRecord(site.owners);
    sites.push({
      id,
      phase: asPhase(site.phase),
      primaryDomain: asString(domains?.primary),
      dnsStatus: asString(domains?.dnsStatus),
      repoName: asString(repo?.name),
      repoPath: asString(repo?.path),
      vercelProject: asString(vercel?.project),
      productionUrl: asString(vercel?.productionUrl),
      latestPreviewUrl: asString(vercel?.latestPreviewUrl),
      vercelStatus: asString(vercel?.status),
      ownerHuman: asString(owners?.human),
      notes: asString(site.notes),
    });
  }
  return sites;
}

export function parseRegistryBots(value: unknown): BoardBot[] | null {
  const root = asRecord(value);
  if (!root || !Array.isArray(root.bots)) return null;
  const bots: BoardBot[] = [];
  for (const entry of root.bots) {
    const bot = asRecord(entry);
    if (!bot) continue;
    const id = asString(bot.id);
    const name = asString(bot.name);
    if (!id || !name) continue;
    const ownedPhases = Array.isArray(bot.ownedPhases)
      ? bot.ownedPhases.filter((phase): phase is number => typeof phase === "number" && Number.isFinite(phase))
      : [];
    bots.push({ id, name, ownedPhases });
  }
  return bots;
}
