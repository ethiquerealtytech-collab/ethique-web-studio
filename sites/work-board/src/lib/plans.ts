import plansFile from "../data/plans.json";

/**
 * The work plan for each site, shown on the wall screen. The team edits
 * src/data/plans.json by hand and pushes; nothing here reads the network.
 */

export type PlanState = "doing" | "waiting" | "calm" | "action";

export type SitePlan = {
  state: PlanState;
  owner: string;
  now: string;
  next: string;
  waitingOn: string | null;
  /** Day the row was last changed (YYYY-MM-DD). Falls back to the file's "updated". */
  updated: string | null;
};

export type OwnerLine = { owner: string; doing: string };

type PlanRow = Omit<SitePlan, "updated"> & { match: string[]; updated?: string };
type PlansFile = { updated: string; owners: OwnerLine[]; sites: PlanRow[] };

const STATES: PlanState[] = ["doing", "waiting", "calm", "action"];

function isRow(value: unknown): value is PlanRow {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    Array.isArray(row.match) &&
    row.match.every((m) => typeof m === "string") &&
    STATES.includes(row.state as PlanState) &&
    typeof row.owner === "string" &&
    typeof row.now === "string" &&
    typeof row.next === "string" &&
    (row.waitingOn === null || typeof row.waitingOn === "string") &&
    (row.updated === undefined || typeof row.updated === "string")
  );
}

/** Bad rows are dropped, not thrown, so one typo cannot take the wall screen down. */
export function readPlans(raw: unknown): { updated: string; owners: OwnerLine[]; byProject: Map<string, SitePlan> } {
  const file = (raw && typeof raw === "object" ? raw : {}) as Partial<PlansFile>;
  const byProject = new Map<string, SitePlan>();
  const fileDate = typeof file.updated === "string" ? file.updated : null;
  for (const row of Array.isArray(file.sites) ? file.sites : []) {
    if (!isRow(row)) continue;
    const plan: SitePlan = { state: row.state, owner: row.owner, now: row.now, next: row.next, waitingOn: row.waitingOn, updated: row.updated ?? fileDate };
    for (const key of row.match) if (!byProject.has(key)) byProject.set(key, plan);
  }
  const owners = (Array.isArray(file.owners) ? file.owners : []).filter(
    (o): o is OwnerLine => Boolean(o) && typeof o.owner === "string" && typeof o.doing === "string",
  );
  return { updated: typeof file.updated === "string" ? file.updated : "", owners, byProject };
}

export const PLANS = readPlans(plansFile);

/** Looks up by Vercel project name first, then by board id. */
export function planFor(keys: (string | null | undefined)[], plans = PLANS): SitePlan | null {
  for (const key of keys) if (key && plans.byProject.has(key)) return plans.byProject.get(key) ?? null;
  return null;
}
