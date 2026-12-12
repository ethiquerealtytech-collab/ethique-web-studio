/**
 * Read env with index access so Next does not inline build-time values.
 * Direct `process.env.NAME` reads can be frozen at build. The live feed
 * must see tokens added in the Vercel dashboard without a code change.
 */
export type BoardEnv = {
  githubToken: string | null;
  vercelToken: string | null;
  vercelTeamId: string;
  statusToken: string | null;
  password: string | null;
};

export const DEFAULT_VERCEL_TEAM_ID = "team_oEM3rB74nwIUOF9rN8WjuwZ2";
export const GITHUB_ORG = "ethiquerealtytech-collab";
export const REGISTRY_REPO = "swan-engine";
export const REGISTRY_REF = "main";

type EnvSource = Record<string, string | undefined>;

function clean(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function readEnv(source: EnvSource = process.env): BoardEnv {
  return {
    githubToken: clean(source.GITHUB_TOKEN),
    vercelToken: clean(source.VERCEL_API_TOKEN),
    vercelTeamId: clean(source.VERCEL_TEAM_ID) ?? DEFAULT_VERCEL_TEAM_ID,
    statusToken: clean(source.STATUS_API_TOKEN),
    password: clean(source.WORK_BOARD_PASSWORD),
  };
}
