export type Owner = "Sunil" | "Vaibhav" | "bot";

export type Attention = "dns" | "legacy" | "missing" | "check";

export type Project = {
  id: string;
  name: string;
  scope: "public" | "internal" | "legacy" | "separate";
  status: string;
  phase: number | null;
  vercelProject: string | null;
  repo: string | null;
  code: string | null;
  liveUrl: string | null;
  customDomain: string | null;
  staleUrl: string | null;
  previewUrl: string | null;
  prUrl: string | null;
  previewNote: string | null;
  owner: Owner | null;
  attention: Attention | null;
  happening: string;
};

export type Domain = {
  domain: string;
  registrar: string;
  status: string;
  phase: string;
  vercel: string | null;
  notes: string;
  priority: string;
  expires: string | null;
  phaseNumber?: number | null;
  vercelProject?: string | null;
  liveUrl?: string | null;
  attention?: Attention | null;
  owner?: Owner | null;
};

export type Portfolio = {
  updated: string;
  source: string;
  godaddy_ui_count: number;
  godaddy_scraped_unique: number;
  inventory_total: number;
  godaddy_alert: string;
  projects: Project[];
  domains: Domain[];
};

export type ProductionDeploy = {
  state: string;
  commitSha: string | null;
  commitShort: string | null;
  deployedAt: string | null;
  deployedAtIst: string | null;
  url: string | null;
};

export type PreviewDeploy = {
  id: string;
  projectId: string;
  projectName: string;
  url: string | null;
  branch: string | null;
  prNumber: number | null;
  prUrl: string | null;
  state: string;
  commitSha: string | null;
  deployedAt: string | null;
  deployedAtIst: string | null;
  repo: string | null;
  source: "vercel" | "snapshot";
};

export type OpenPull = {
  repo: string;
  number: number;
  title: string;
  url: string;
  branch: string;
  updatedAt: string | null;
};

export type BoardBot = {
  id: string;
  name: string;
  ownedPhases: number[];
};

export type BoardProject = Project & {
  production: ProductionDeploy | null;
  previews: PreviewDeploy[];
  pullRequests: OpenPull[];
};

export type AttentionItem = {
  kind: "project" | "domain" | "deploy";
  id: string;
  name: string;
  status: string;
  attention: Attention | null;
  detail: string;
};

export type SourceState = {
  registry: "github" | "snapshot" | "error";
  vercel: "live" | "off" | "error";
  pulls: "live" | "off" | "error";
};

export type BoardFeed = {
  generatedAt: string;
  generatedAtIst: string;
  mode: "live" | "snapshot";
  sourceLabel: string;
  sources: SourceState;
  warnings: string[];
  updated: string;
  source: string;
  godaddy_alert: string;
  projects: BoardProject[];
  domains: Domain[];
  previews: PreviewDeploy[];
  pulls: OpenPull[];
  unassignedPulls: OpenPull[];
  bots: BoardBot[];
  attention: AttentionItem[];
};
