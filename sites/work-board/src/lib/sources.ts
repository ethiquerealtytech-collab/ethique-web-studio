import { paginationCursor, parseDeployment, parseDeployments, parseProjects, type NormalizedDeployment, type NormalizedProject } from "./deployments";
import { GITHUB_ORG, REGISTRY_REF, REGISTRY_REPO, type BoardEnv } from "./env";
import { parseRegistryBots, parseRegistrySites, type RegistrySite } from "./registry";
import type { BoardBot, OpenPull } from "../data/types";

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export type RegistryFetch =
  | { status: "off" }
  | { status: "error"; message: string }
  | { status: "ok"; sites: RegistrySite[]; bots: BoardBot[]; warnings: string[] };

export type VercelFetch =
  | { status: "off" }
  | { status: "error"; message: string }
  | { status: "ok"; projects: NormalizedProject[]; deployments: NormalizedDeployment[]; warnings: string[] };

export type PullFetch =
  | { status: "off" }
  | { status: "error"; message: string }
  | { status: "ok"; pulls: OpenPull[]; warnings: string[]; filesByPull: Map<string, string[]> };

const REQUEST_TIMEOUT_MS = 8000;
const MAX_PROJECT_PAGES = 5;
const MAX_DEPLOYMENT_PAGES = 3;
const MAX_PREVIEWS_WINDOW = 300;
const MAX_PULLS = 50;

export async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    throw new Error("not-json");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return parsed;
  const envelope = parsed as { content?: unknown; encoding?: unknown };
  if (envelope.encoding === "base64" && typeof envelope.content === "string") {
    const decoded = Buffer.from(envelope.content.replace(/\n/g, ""), "base64").toString("utf8");
    return JSON.parse(decoded) as unknown;
  }
  return parsed;
}

async function mapPool<T, R>(items: T[], limit: number, task: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const current = cursor;
      cursor += 1;
      results[current] = await task(items[current]);
    }
  });
  await Promise.all(workers);
  return results;
}

function githubHeaders(token: string, raw = false): HeadersInit {
  return {
    Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "dholera-work-board",
  };
}

async function githubGet(fetchImpl: FetchLike, token: string, url: string, raw = false): Promise<Response> {
  return fetchImpl(url, {
    headers: githubHeaders(token, raw),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

function statusMessage(source: string, status: number): string {
  if (status === 401 || status === 403) return `${source} returned ${status}. Check the token.`;
  if (status === 429) return `${source} returned 429. Try Refresh in a minute.`;
  return `${source} returned ${status}.`;
}

async function loadGithubJson(fetchImpl: FetchLike, token: string, path: string): Promise<unknown> {
  const url = `https://api.github.com/repos/${GITHUB_ORG}/${REGISTRY_REPO}/contents/${path}?ref=${REGISTRY_REF}`;
  const response = await githubGet(fetchImpl, token, url, true);
  if (!response.ok) {
    throw new Error(statusMessage("GitHub registry", response.status));
  }
  try {
    return await readJson(response);
  } catch {
    throw new Error("GitHub registry returned a response that was not JSON.");
  }
}

export async function fetchRegistry(token: string | null, fetchImpl: FetchLike): Promise<RegistryFetch> {
  if (!token) return { status: "off" };
  try {
    const sitesValue = await loadGithubJson(fetchImpl, token, "registry/sites.json");
    const sites = parseRegistrySites(sitesValue);
    if (!sites) return { status: "error", message: "GitHub registry sites.json was not the expected shape." };
    const warnings: string[] = [];
    let bots: BoardBot[] = [];
    try {
      const botsValue = await loadGithubJson(fetchImpl, token, "registry/bots.json");
      const parsed = parseRegistryBots(botsValue);
      if (!parsed) warnings.push("GitHub registry bots.json was not the expected shape.");
      else bots = parsed;
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") warnings.push("GitHub bots timed out.");
      else if (error instanceof Error && error.message.startsWith("GitHub")) {
        warnings.push(error.message.replace("GitHub registry", "GitHub bots"));
      } else warnings.push("GitHub bots could not be read.");
    }
    return { status: "ok", sites, bots, warnings };
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return { status: "error", message: "GitHub registry timed out." };
    }
    if (error instanceof Error && error.message.startsWith("GitHub")) {
      return { status: "error", message: error.message };
    }
    return { status: "error", message: "GitHub registry could not be reached." };
  }
}

function vercelUrl(path: string, teamId: string, query: Record<string, string | undefined>): string {
  const url = new URL(`https://api.vercel.com${path}`);
  url.searchParams.set("teamId", teamId);
  for (const [key, value] of Object.entries(query)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

async function vercelGet(fetchImpl: FetchLike, token: string, url: string): Promise<Response> {
  return fetchImpl(url, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
}

export async function fetchVercel(token: string | null, teamId: string, fetchImpl: FetchLike): Promise<VercelFetch> {
  if (!token) return { status: "off" };
  try {
    const projects: NormalizedProject[] = [];
    let projectCursor: string | null = null;
    for (let page = 0; page < MAX_PROJECT_PAGES; page += 1) {
      const response = await vercelGet(
        fetchImpl,
        token,
        vercelUrl("/v9/projects", teamId, { limit: "100", from: projectCursor ?? undefined }),
      );
      if (!response.ok) return { status: "error", message: statusMessage("Vercel", response.status) };
      const body = await readJson(response);
      projects.push(...parseProjects(body));
      const next = paginationCursor(body);
      if (!next || next === projectCursor) break;
      projectCursor = next;
    }

    const deployments: NormalizedDeployment[] = [];
    let deploymentCursor: string | null = null;
    for (let page = 0; page < MAX_DEPLOYMENT_PAGES && deployments.length < MAX_PREVIEWS_WINDOW; page += 1) {
      const response = await vercelGet(
        fetchImpl,
        token,
        vercelUrl("/v6/deployments", teamId, { limit: "100", until: deploymentCursor ?? undefined }),
      );
      if (!response.ok) return { status: "error", message: statusMessage("Vercel", response.status) };
      const body = await readJson(response);
      deployments.push(...parseDeployments(body));
      const next = paginationCursor(body);
      if (!next || next === deploymentCursor) break;
      deploymentCursor = next;
    }

    const warnings: string[] = [];
    const covered = new Set(
      deployments.filter((deployment) => deployment.target === "production").map((deployment) => deployment.projectName),
    );
    const missing = projects.filter((project) => !covered.has(project.name));
    const extras = await mapPool(missing, 4, async (project) => {
      try {
        const response = await vercelGet(
          fetchImpl,
          token,
          vercelUrl("/v6/deployments", teamId, { limit: "1", projectId: project.id, target: "production" }),
        );
        if (!response.ok) {
          warnings.push(`Vercel production for ${project.name} returned ${response.status}.`);
          return null;
        }
        const body = await readJson(response);
        return parseDeployments(body)[0] ?? parseDeployment(asFirst(body), project.name);
      } catch {
        warnings.push(`Vercel production for ${project.name} could not be reached.`);
        return null;
      }
    });
    for (const extra of extras) {
      if (extra && !deployments.some((deployment) => deployment.id === extra.id)) deployments.push(extra);
    }

    return { status: "ok", projects, deployments, warnings };
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return { status: "error", message: "Vercel timed out." };
    }
    if (error instanceof Error && error.message === "not-json") {
      return { status: "error", message: "Vercel returned a response that was not JSON." };
    }
    return { status: "error", message: "Vercel could not be reached." };
  }
}

function asFirst(body: unknown): unknown {
  if (!body || typeof body !== "object") return null;
  const deployment = (body as { deployment?: unknown }).deployment;
  return deployment ?? null;
}

type SearchItem = {
  number?: unknown;
  title?: unknown;
  html_url?: unknown;
  repository_url?: unknown;
  pull_request?: unknown;
};

function repoFromApiUrl(value: string): { owner: string; repo: string } | null {
  const match = value.match(/\/repos\/([^/]+)\/([^/]+)$/);
  if (!match) return null;
  return { owner: decodeURIComponent(match[1]), repo: decodeURIComponent(match[2]) };
}

export async function fetchOpenPulls(token: string | null, fetchImpl: FetchLike): Promise<PullFetch> {
  if (!token) return { status: "off" };
  try {
    const query = encodeURIComponent(`org:${GITHUB_ORG} is:pr is:open`);
    const response = await githubGet(
      fetchImpl,
      token,
      `https://api.github.com/search/issues?q=${query}&per_page=${MAX_PULLS}&sort=updated`,
    );
    if (!response.ok) return { status: "error", message: statusMessage("GitHub pull requests", response.status) };
    const body = (await readJson(response)) as { items?: SearchItem[]; total_count?: number };
    const items = Array.isArray(body.items) ? body.items : [];
    const warnings: string[] = [];
    if (typeof body.total_count === "number" && body.total_count > items.length) {
      warnings.push(`Showing ${items.length} of ${body.total_count} open pull requests.`);
    }

    let detailFailures = 0;
    const pulls = (
      await mapPool(items.slice(0, MAX_PULLS), 4, async (item) => {
        if (!item.pull_request || typeof item.number !== "number" || typeof item.repository_url !== "string") return null;
        const repo = repoFromApiUrl(item.repository_url);
        if (!repo) return null;
        try {
          const detailResponse = await githubGet(
            fetchImpl,
            token,
            `https://api.github.com/repos/${repo.owner}/${repo.repo}/pulls/${item.number}`,
          );
          if (!detailResponse.ok) {
            detailFailures += 1;
            return null;
          }
          const detail = (await readJson(detailResponse)) as {
            title?: unknown;
            html_url?: unknown;
            updated_at?: unknown;
            head?: { ref?: unknown };
          };
          let files: string[] = [];
          try {
            const filesResponse = await githubGet(
              fetchImpl,
              token,
              `https://api.github.com/repos/${repo.owner}/${repo.repo}/pulls/${item.number}/files?per_page=100`,
            );
            if (filesResponse.ok) {
              const fileBody = await readJson(filesResponse);
              if (Array.isArray(fileBody)) {
                files = fileBody.flatMap((entry) => {
                  if (!entry || typeof entry !== "object") return [];
                  const filename = (entry as { filename?: unknown }).filename;
                  return typeof filename === "string" ? [filename] : [];
                });
              }
            }
          } catch {
            files = [];
          }
          const title = typeof detail.title === "string" && detail.title.trim() ? detail.title.trim() : `PR #${item.number}`;
          const url = typeof detail.html_url === "string" ? detail.html_url : `https://github.com/${repo.owner}/${repo.repo}/pull/${item.number}`;
          const branch = typeof detail.head?.ref === "string" ? detail.head.ref : "";
          return {
            pull: {
              repo: repo.repo,
              number: item.number,
              title,
              url,
              branch,
              updatedAt: typeof detail.updated_at === "string" ? detail.updated_at : null,
            } satisfies OpenPull,
            files,
          };
        } catch {
          detailFailures += 1;
          return null;
        }
      })
    ).filter((entry): entry is { pull: OpenPull; files: string[] } => Boolean(entry));

    if (detailFailures > 0) warnings.push("Some open pull requests could not be read.");
    return {
      status: "ok",
      pulls: pulls.map((entry) => entry.pull),
      warnings,
      filesByPull: new Map(pulls.map((entry) => [`${entry.pull.repo}#${entry.pull.number}`, entry.files])),
    };
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return { status: "error", message: "GitHub pull requests timed out." };
    }
    if (error instanceof Error && error.message === "not-json") {
      return { status: "error", message: "GitHub pull requests returned a response that was not JSON." };
    }
    return { status: "error", message: "GitHub pull requests could not be reached." };
  }
}

export async function collectLive(env: BoardEnv, fetchImpl: FetchLike): Promise<{
  registry: RegistryFetch;
  vercel: VercelFetch;
  pulls: PullFetch;
}> {
  if (!env.githubToken && !env.vercelToken) {
    return { registry: { status: "off" }, vercel: { status: "off" }, pulls: { status: "off" } };
  }
  const [registry, vercel, pulls] = await Promise.all([
    fetchRegistry(env.githubToken, fetchImpl),
    fetchVercel(env.vercelToken, env.vercelTeamId, fetchImpl),
    fetchOpenPulls(env.githubToken, fetchImpl),
  ]);
  return { registry, vercel, pulls };
}
