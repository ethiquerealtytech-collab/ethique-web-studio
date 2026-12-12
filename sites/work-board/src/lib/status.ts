import type { BoardFeed, BoardProject } from "../data/types";
import { authorizeBearer } from "./auth";

export type StatusBody = {
  generatedAt: string;
  mode: "live" | "snapshot";
  summary: {
    label: string;
    generatedAtIst: string;
    snapshotUpdated: string;
    sources: BoardFeed["sources"];
    counts: {
      projects: number;
      previews: number;
      openPullRequests: number;
      attention: number;
      bots: number;
    };
    bots: BoardFeed["bots"];
    warnings: string[];
    openPullRequests: BoardFeed["pulls"];
    unassignedPullRequests: BoardFeed["unassignedPulls"];
  };
  projects: BoardProject[];
  previews: BoardFeed["previews"];
  attention: BoardFeed["attention"];
};

export function toStatusBody(feed: BoardFeed): StatusBody {
  return {
    generatedAt: feed.generatedAt,
    mode: feed.mode,
    summary: {
      label: feed.sourceLabel,
      generatedAtIst: feed.generatedAtIst,
      snapshotUpdated: feed.updated,
      sources: feed.sources,
      counts: {
        projects: feed.projects.length,
        previews: feed.previews.length,
        openPullRequests: feed.pulls.length,
        attention: feed.attention.length,
        bots: feed.bots.length,
      },
      bots: feed.bots,
      warnings: feed.warnings,
      openPullRequests: feed.pulls,
      unassignedPullRequests: feed.unassignedPulls,
    },
    projects: feed.projects,
    previews: feed.previews,
    attention: feed.attention,
  };
}

export async function handleStatusRequest(
  request: Request,
  deps: {
    token: string | null | undefined;
    load: (refresh: boolean) => Promise<BoardFeed>;
  },
): Promise<Response> {
  const allowed = await authorizeBearer(request.headers.get("authorization"), deps.token);
  if (!allowed) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store", "WWW-Authenticate": "Bearer" } },
    );
  }
  const refresh = new URL(request.url).searchParams.get("refresh") === "1";
  try {
    const feed = await deps.load(refresh);
    return Response.json(toStatusBody(feed), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { error: "The board could not be loaded." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
