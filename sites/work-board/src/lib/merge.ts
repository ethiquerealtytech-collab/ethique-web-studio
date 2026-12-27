import { isSiteProjectName } from "./tv";
import type {
  AttentionItem,
  BoardFeed,
  BoardProject,
  Domain,
  OpenPull,
  Portfolio,
  PreviewDeploy,
  Project,
  SourceState,
} from "../data/types";
import { toPreview, toProduction, type NormalizedDeployment, type NormalizedProject } from "./deployments";
import { hostOf } from "./labels";
import { asOwner, attentionFromDns, type RegistrySite } from "./registry";
import type { PullFetch, RegistryFetch, VercelFetch } from "./sources";
import { formatIst } from "./time";

export function describeSources(
  sources: SourceState,
  tokens: { github: boolean; vercel: boolean },
): { mode: "live" | "snapshot"; sourceLabel: string } {
  const githubUp = sources.registry === "github" || sources.pulls === "live";
  const vercelUp = sources.vercel === "live";
  if (vercelUp && githubUp) {
    if (sources.pulls === "error" && sources.registry === "github") {
      return { mode: "live", sourceLabel: "Live: Vercel + GitHub. Open pull requests could not be loaded." };
    }
    if (sources.registry === "error") {
      return { mode: "live", sourceLabel: "Live: Vercel + GitHub. The registry could not be loaded, so site rows stay on the local snapshot." };
    }
    return { mode: "live", sourceLabel: "Live: Vercel + GitHub" };
  }
  if (vercelUp && !tokens.github) {
    return {
      mode: "live",
      sourceLabel: "Live: Vercel. Add GITHUB_TOKEN in Vercel env vars for the registry and pull requests.",
    };
  }
  if (githubUp && !tokens.vercel) {
    return {
      mode: "live",
      sourceLabel: "Live: GitHub. Add VERCEL_API_TOKEN in Vercel env vars for deployments and previews.",
    };
  }
  if (vercelUp) {
    return { mode: "live", sourceLabel: "Live: Vercel. GitHub could not be reached." };
  }
  if (githubUp) {
    return { mode: "live", sourceLabel: "Live: GitHub. Vercel could not be reached." };
  }
  if (!tokens.github && !tokens.vercel) {
    return {
      mode: "snapshot",
      sourceLabel: "Snapshot mode. Add VERCEL_API_TOKEN and GITHUB_TOKEN in Vercel env vars for the live feed.",
    };
  }
  return {
    mode: "snapshot",
    sourceLabel: "Snapshot mode. The live feed could not be reached, so this is the local snapshot.",
  };
}

function blankProject(project: Project): BoardProject {
  return { ...project, production: null, previews: [], pullRequests: [] };
}

function matchesSite(project: BoardProject, site: RegistrySite): boolean {
  if (site.vercelProject && (project.vercelProject === site.vercelProject || project.id === site.vercelProject)) return true;
  if (project.id === site.id) return true;
  if (!site.primaryDomain) return false;
  const liveHost = project.liveUrl ? hostOf(project.liveUrl) : null;
  return liveHost === site.primaryDomain || project.customDomain === site.primaryDomain;
}

function projectFromSite(site: RegistrySite): BoardProject {
  const attention = attentionFromDns(site.dnsStatus);
  const dnsDrift = site.dnsStatus === "drift" || site.dnsStatus === "missing";
  return blankProject({
    id: site.vercelProject || site.id,
    name: site.primaryDomain || site.vercelProject || site.id,
    scope: "public",
    status: dnsDrift ? "drift" : site.vercelStatus === "READY" ? "live" : "check",
    phase: site.phase,
    vercelProject: site.vercelProject,
    repo: site.repoName,
    code: site.repoPath,
    liveUrl: site.productionUrl,
    customDomain: site.dnsStatus === "drift" ? site.primaryDomain : null,
    staleUrl: null,
    previewUrl: site.latestPreviewUrl,
    prUrl: null,
    previewNote: null,
    owner: asOwner(site.ownerHuman),
    attention,
    happening: site.notes ? site.notes.slice(0, 280) : "From the canonical registry.",
  });
}

function overlaySite(project: BoardProject, site: RegistrySite) {
  if (typeof site.phase === "number") project.phase = site.phase;
  if (site.repoName) project.repo = site.repoName;
  if (site.repoPath) project.code = site.repoPath;
  if (site.vercelProject) project.vercelProject = site.vercelProject;
  if (site.productionUrl && /^https?:\/\//.test(site.productionUrl)) project.liveUrl = site.productionUrl;
  const owner = asOwner(site.ownerHuman);
  if (owner) project.owner = owner;
  if (!project.previewUrl && site.latestPreviewUrl) project.previewUrl = site.latestPreviewUrl;
  const dnsAttention = attentionFromDns(site.dnsStatus);
  if (!project.attention && dnsAttention) project.attention = dnsAttention;
  if ((site.dnsStatus === "drift" || site.dnsStatus === "missing") && project.status === "live") {
    project.status = "drift";
    if (!project.customDomain && site.primaryDomain) project.customDomain = site.primaryDomain;
  }
}

function applyRegistry(projects: BoardProject[], sites: RegistrySite[]) {
  const used = new Set<string>();
  for (const site of sites) {
    const index = projects.findIndex((project) => !used.has(project.id) && matchesSite(project, site));
    if (index >= 0) {
      used.add(projects[index].id);
      overlaySite(projects[index], site);
      continue;
    }
    const created = projectFromSite(site);
    used.add(created.id);
    projects.push(created);
  }
}

const UNKNOWN_PROJECT = "This Vercel project is not in the local snapshot or the canonical registry.";

function projectFromVercel(project: NormalizedProject): BoardProject {
  return blankProject({
    id: project.name,
    name: project.name,
    scope: "internal",
    status: "check",
    phase: null,
    vercelProject: project.name,
    repo: null,
    code: null,
    liveUrl: null,
    customDomain: null,
    staleUrl: null,
    previewUrl: null,
    prUrl: null,
    previewNote: null,
    owner: null,
    attention: "check",
    happening: UNKNOWN_PROJECT,
  });
}

function attachDeployments(projects: BoardProject[], deployments: NormalizedDeployment[]): PreviewDeploy[] {
  const byName = new Map<string, BoardProject[]>();
  for (const project of projects) {
    if (!project.vercelProject) continue;
    const list = byName.get(project.vercelProject) ?? [];
    list.push(project);
    byName.set(project.vercelProject, list);
  }

  const productionByName = new Map<string, NormalizedDeployment>();
  for (const deployment of deployments) {
    if (deployment.target !== "production") continue;
    const current = productionByName.get(deployment.projectName);
    if (!current || deployment.created > current.created) productionByName.set(deployment.projectName, deployment);
  }
  for (const [name, deployment] of productionByName) {
    for (const project of byName.get(name) ?? []) {
      project.production = toProduction(deployment);
      if (!project.liveUrl && deployment.url && deployment.state === "READY") project.liveUrl = deployment.url;
    }
  }

  const previews: PreviewDeploy[] = [];
  const counts = new Map<string, number>();
  const sorted = deployments
    .filter((deployment) => deployment.target !== "production" && deployment.state !== "CANCELED")
    .sort((a, b) => b.created - a.created);
  for (const deployment of sorted) {
    const count = counts.get(deployment.projectName) ?? 0;
    if (count >= 25) continue;
    counts.set(deployment.projectName, count + 1);
    const preview = toPreview(deployment);
    previews.push(preview);
    for (const project of byName.get(deployment.projectName) ?? []) project.previews.push(preview);
  }
  return previews;
}

function snapshotPreviews(projects: BoardProject[]): PreviewDeploy[] {
  const previews: PreviewDeploy[] = [];
  for (const project of projects) {
    if (!project.previewUrl) continue;
    const preview: PreviewDeploy = {
      id: `snapshot-${project.id}`,
      projectId: project.id,
      projectName: project.vercelProject ?? project.name,
      url: project.previewUrl,
      branch: null,
      prNumber: null,
      prUrl: project.prUrl,
      state: "SNAPSHOT",
      commitSha: null,
      deployedAt: null,
      deployedAtIst: null,
      repo: project.repo,
      source: "snapshot",
    };
    project.previews.push(preview);
    previews.push(preview);
  }
  return previews;
}

function fileMatches(code: string | null, files: string[]): boolean {
  if (!code || files.length === 0) return false;
  const prefix = code.endsWith("/") ? code : `${code}/`;
  return files.some((file) => file === code || file.startsWith(prefix));
}

function linkPulls(projects: BoardProject[], pulls: OpenPull[], filesByPull: Map<string, string[]>) {
  const unassigned: OpenPull[] = [];
  for (const pull of pulls) {
    const files = filesByPull.get(`${pull.repo}#${pull.number}`) ?? [];
    const previewHits = projects.filter((project) =>
      project.previews.some(
        (preview) =>
          (preview.prNumber === pull.number && (preview.repo === pull.repo || preview.repo?.endsWith(`/${pull.repo}`))) ||
          (preview.branch && preview.branch === pull.branch && (preview.repo === pull.repo || preview.repo?.endsWith(`/${pull.repo}`) || project.repo === pull.repo)),
      ),
    );
    if (previewHits.length > 0) {
      for (const project of previewHits) project.pullRequests.push(pull);
      continue;
    }
    const pathHits = projects.filter((project) => project.repo === pull.repo && fileMatches(project.code, files));
    if (pathHits.length > 0) {
      for (const project of pathHits) project.pullRequests.push(pull);
      continue;
    }
    const repoHits = projects.filter((project) => project.repo === pull.repo);
    if (repoHits.length === 1) {
      repoHits[0].pullRequests.push(pull);
      continue;
    }
    unassigned.push(pull);
  }
  return unassigned;
}

function needsProject(project: BoardProject): boolean {
  return Boolean(project.attention) || project.status === "drift" || project.status === "legacy";
}

function buildAttention(projects: BoardProject[], domains: Domain[]): AttentionItem[] {
  const items: AttentionItem[] = [];
  const flaggedDomains = new Set<string>();
  for (const project of projects) {
    const failed = project.production?.state === "ERROR";
    const needs = needsProject(project);
    if (!needs && !failed) continue;
    if (project.customDomain) flaggedDomains.add(project.customDomain);
    const detail = [failed ? "Production deploy failed." : null, project.happening].filter(Boolean).join(" ");
    items.push({
      kind: failed && !needs ? "deploy" : "project",
      id: project.id,
      name: project.name,
      status: failed && project.status === "live" ? "drift" : project.status,
      attention: project.attention,
      detail,
    });
  }
  for (const domain of domains) {
    if (!domain.attention || flaggedDomains.has(domain.domain)) continue;
    items.push({
      kind: "domain",
      id: domain.domain,
      name: domain.domain,
      status: domain.status,
      attention: domain.attention,
      detail: domain.phase,
    });
  }
  return items;
}

function pushWarning(warnings: string[], message: string) {
  if (!warnings.includes(message)) warnings.push(message);
}

/** A domain attached in Vercel is the live address, whatever the snapshot says. */
function applyVercelDomains(projects: BoardProject[], vercelProjects: NormalizedProject[]) {
  const byName = new Map(vercelProjects.map((project) => [project.name, project]));
  for (const project of projects) {
    const vercel = project.vercelProject ? byName.get(project.vercelProject) : undefined;
    if (!vercel) continue;
    const domain = vercel.domains?.[0];
    const unknown = project.attention === "check" && project.happening === UNKNOWN_PROJECT;
    if (!domain) {
      // A swan-engine site with no domain is a normal preview, not a problem.
      if (unknown && isSiteProjectName(vercel.name)) {
        project.attention = null;
        project.status = "check";
        project.happening = "Preview on Vercel. No domain yet.";
      }
      continue;
    }
    project.liveUrl = `https://${domain}`;
    project.customDomain = domain;
    if (project.attention === "dns") project.attention = null;
    if (unknown) {
      project.attention = null;
      project.status = "live";
      project.scope = "public";
      project.happening = `Live on ${domain}.`;
    }
  }
}

export function buildFeed(input: {
  snapshot: Portfolio;
  registry: RegistryFetch;
  vercel: VercelFetch;
  pulls: PullFetch;
  tokens: { github: boolean; vercel: boolean };
  now: number;
}): BoardFeed {
  const projects = input.snapshot.projects.map(blankProject);
  const warnings: string[] = [];
  const sources: SourceState = { registry: "snapshot", vercel: "off", pulls: "off" };

  if (input.registry.status === "ok") {
    applyRegistry(projects, input.registry.sites);
    sources.registry = "github";
    for (const warning of input.registry.warnings) pushWarning(warnings, warning);
  } else if (input.registry.status === "error") {
    sources.registry = "error";
    pushWarning(warnings, input.registry.message);
  }

  let previews: PreviewDeploy[];
  if (input.vercel.status === "ok") {
    sources.vercel = "live";
    const known = new Set(projects.map((project) => project.vercelProject).filter((name): name is string => Boolean(name)));
    for (const project of input.vercel.projects) {
      if (!known.has(project.name)) {
        projects.push(projectFromVercel(project));
        known.add(project.name);
      }
    }
    previews = attachDeployments(projects, input.vercel.deployments);
    applyVercelDomains(projects, input.vercel.projects);
    for (const warning of input.vercel.warnings) pushWarning(warnings, warning);
  } else if (input.vercel.status === "error") {
    sources.vercel = "error";
    pushWarning(warnings, input.vercel.message);
    previews = snapshotPreviews(projects);
  } else {
    previews = snapshotPreviews(projects);
  }

  let pulls: OpenPull[] = [];
  let unassignedPulls: OpenPull[] = [];
  if (input.pulls.status === "ok") {
    sources.pulls = "live";
    pulls = input.pulls.pulls;
    unassignedPulls = linkPulls(projects, pulls, input.pulls.filesByPull);
    for (const warning of input.pulls.warnings) pushWarning(warnings, warning);
  } else if (input.pulls.status === "error") {
    sources.pulls = "error";
    pushWarning(warnings, input.pulls.message);
  }

  const described = describeSources(sources, input.tokens);
  return {
    generatedAt: new Date(input.now).toISOString(),
    generatedAtIst: formatIst(input.now),
    mode: described.mode,
    sourceLabel: described.sourceLabel,
    sources,
    warnings,
    updated: input.snapshot.updated,
    source: input.snapshot.source,
    godaddy_alert: input.snapshot.godaddy_alert,
    projects,
    domains: input.snapshot.domains,
    previews,
    pulls,
    unassignedPulls,
    bots: input.registry.status === "ok" ? input.registry.bots : [],
    attention: buildAttention(projects, input.snapshot.domains),
  };
}
