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
