import { formatIst, isoFromEpoch } from "./time";
import type { PreviewDeploy, ProductionDeploy } from "../data/types";

export type NormalizedDeployment = {
  id: string;
  projectId: string;
  projectName: string;
  url: string | null;
  state: string;
  created: number;
  target: "production" | "preview";
  commitSha: string | null;
  branch: string | null;
  prNumber: number | null;
  org: string | null;
  repo: string | null;
};

export type NormalizedProject = {
  id: string;
  name: string;
  /** Custom production domains (not *.vercel.app), apex first. */
  domains?: string[];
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

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function absoluteUrl(value: string | null): string | null {
  if (!value) return null;
  if (value.startsWith("https://") || value.startsWith("http://")) return value;
  return `https://${value}`;
}

function metaString(meta: Record<string, unknown> | null, keys: string[]): string | null {
  if (!meta) return null;
  for (const key of keys) {
    const value = asString(meta[key]);
    if (value) return value;
  }
  return null;
}

function splitRepo(value: string | null): { org: string | null; repo: string | null } {
  if (!value) return { org: null, repo: null };
  const [org, repo] = value.split("/");
  if (repo) return { org, repo };
  return { org: null, repo: value };
}

export function paginationCursor(body: unknown): string | null {
  const root = asRecord(body);
  const pagination = asRecord(root?.pagination);
  const next = pagination?.next;
  if (typeof next === "number" && Number.isFinite(next)) return String(next);
  return asString(next);
}

function hostName(value: unknown): string | null {
  const raw = typeof value === "string" ? value : asString(asRecord(value)?.domain);
  if (!raw) return null;
  const host = raw.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  return host || null;
}

/** Production aliases that are real domains. Vercel's own *.vercel.app hosts are not a domain. */
export function customDomains(project: Record<string, unknown> | null): string[] {
  if (!project) return [];
  const production = asRecord(asRecord(project.targets)?.production);
  const lists = [production?.alias, project.alias];
  const found = new Set<string>();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      const host = hostName(entry);
      if (!host || host.endsWith(".vercel.app") || !host.includes(".")) continue;
      found.add(host);
    }
  }
  const all = [...found];
  // Drop www.x when x is there too, then put shorter (apex) names first.
  return all.filter((host) => !(host.startsWith("www.") && found.has(host.slice(4)))).sort((a, b) => a.length - b.length || a.localeCompare(b));
}

export function parseProjects(body: unknown): NormalizedProject[] {
  const root = asRecord(body);
  if (!root || !Array.isArray(root.projects)) return [];
  const projects: NormalizedProject[] = [];
  for (const entry of root.projects) {
    const project = asRecord(entry);
    const id = asString(project?.id);
    const name = asString(project?.name);
    if (!id || !name) continue;
    projects.push({ id, name, domains: customDomains(project) });
  }
  return projects;
}

export function parseDeployment(entry: unknown, projectNameFallback?: string | null): NormalizedDeployment | null {
  const deployment = asRecord(entry);
  if (!deployment) return null;
  const projectName = asString(deployment.name) ?? projectNameFallback ?? null;
  const id = asString(deployment.uid) ?? asString(deployment.id);
  if (!projectName || !id) return null;
  const meta = asRecord(deployment.meta);
  const repoParts = splitRepo(metaString(meta, ["githubCommitRepo", "githubRepo"]));
  const prRaw = metaString(meta, ["githubPrId"]);
  const prNumber = prRaw && /^\d+$/.test(prRaw) ? Number(prRaw) : null;
  const created = asNumber(deployment.created) ?? asNumber(deployment.createdAt) ?? 0;
  const target = asString(deployment.target) === "production" ? "production" : "preview";
  return {
    id,
    projectId: asString(deployment.projectId) ?? "",
    projectName,
    url: absoluteUrl(asString(deployment.url)),
    state: asString(deployment.state) ?? asString(deployment.readyState) ?? "UNKNOWN",
    created,
    target,
    commitSha: metaString(meta, ["githubCommitSha"]),
    branch: metaString(meta, ["githubCommitRef"]),
    prNumber,
    org: metaString(meta, ["githubCommitOrg", "githubOrg"]) ?? repoParts.org,
    repo: repoParts.repo,
  };
}

export function parseDeployments(body: unknown): NormalizedDeployment[] {
  const root = asRecord(body);
  if (!root || !Array.isArray(root.deployments)) return [];
  return root.deployments.flatMap((entry) => {
    const deployment = parseDeployment(entry);
    return deployment ? [deployment] : [];
  });
}

export function commitShort(sha: string | null): string | null {
  if (!sha) return null;
  return sha.slice(0, 7);
}

export function toProduction(deployment: NormalizedDeployment): ProductionDeploy {
  return {
    state: deployment.state,
    commitSha: deployment.commitSha,
    commitShort: commitShort(deployment.commitSha),
    deployedAt: isoFromEpoch(deployment.created),
    deployedAtIst: deployment.created > 0 ? formatIst(deployment.created) : null,
    url: deployment.url,
  };
}

export function toPreview(deployment: NormalizedDeployment, source: "vercel" | "snapshot" = "vercel"): PreviewDeploy {
  const repo = deployment.org && deployment.repo ? `${deployment.org}/${deployment.repo}` : deployment.repo;
  return {
    id: deployment.id,
    projectId: deployment.projectId || deployment.projectName,
    projectName: deployment.projectName,
    url: deployment.url,
    branch: deployment.branch,
    prNumber: deployment.prNumber,
    prUrl:
      deployment.prNumber && deployment.org && deployment.repo
        ? `https://github.com/${deployment.org}/${deployment.repo}/pull/${deployment.prNumber}`
        : null,
    state: deployment.state,
    commitSha: deployment.commitSha,
    deployedAt: isoFromEpoch(deployment.created),
    deployedAtIst: deployment.created > 0 ? formatIst(deployment.created) : null,
    repo,
    source,
  };
}
