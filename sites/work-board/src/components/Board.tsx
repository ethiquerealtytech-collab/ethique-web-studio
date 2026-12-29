import Link from "next/link";
import type { Attention, BoardFeed, BoardProject, Domain, OpenPull, PreviewDeploy } from "@/data/types";
import { deployStateLabel, hostOf } from "@/lib/labels";

const statusLabel: Record<string, string> = {
  live: "Live",
  drift: "Needs attention",
  legacy: "Legacy cleanup",
  separate: "Not deployed",
  parked: "Parked",
  planned: "Planned",
  building: "Building",
  check: "Needs a check",
};

const attentionLabel: Record<Attention, string> = {
  dns: "DNS drift",
  legacy: "Legacy cleanup",
  missing: "Does not resolve",
  check: "Needs a check",
};

const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

const paths = { all: "/", attention: "/attention", previews: "/previews" } as const;

function registrarLabel(value: string) {
  if (value === "check") return "Registrar not confirmed";
  return value;
}

function vercelDash(project: string) {
  return `https://vercel.com/gaiadholerarealestate-7968/${project}`;
}

function Out({ href, children }: { href: string; children: string }) {
  return (
    <a className="out" href={href} target="_blank" rel="noreferrer noopener">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function phaseText(project: BoardProject) {
  if (typeof project.phase === "number") return String(project.phase);
  if (project.scope === "public") return "Not set";
  return "n/a";
}

function StatusBits({ status, attention }: { status: string; attention?: Attention | null }) {
  const label = statusLabel[status] ?? status;
  const badge = attention ? attentionLabel[attention] : null;
  const duplicate = badge !== null && badge.toLowerCase() === label.toLowerCase();
  return (
    <div className="stack">
      <span className={`status status-${status}`}>{label}</span>
      {badge && !duplicate ? <span className={`badge badge-${attention}`}>{badge}</span> : null}
    </div>
  );
}

function deployLine(state: string, sha: string | null, when: string | null) {
  return [deployStateLabel(state), sha, when].filter(Boolean).join(", ");
}

function PreviewLinks({ previews }: { previews: PreviewDeploy[] }) {
  const shown = previews.slice(0, 3);
  return (
    <>
      {shown.map((preview) => (
        <span className="stack" key={preview.id}>
          {preview.url ? (
            <Out href={preview.url}>{hostOf(preview.url)}</Out>
          ) : (
            <span>{deployStateLabel(preview.state)}, no URL yet</span>
          )}
          <span className="muted">
            {preview.source === "snapshot"
              ? "From the local snapshot"
              : deployLine(preview.state, preview.branch, preview.deployedAtIst)}
          </span>
        </span>
      ))}
    </>
  );
}

function PullLinks({ pulls }: { pulls: OpenPull[] }) {
  return (
    <>
      {pulls.map((pull) => (
        <span className="stack" key={`${pull.repo}#${pull.number}`}>
          <Out href={pull.url}>{`PR #${pull.number}`}</Out>
          <span className="muted">
            {pull.title}
            {pull.branch ? `, ${pull.branch}` : ""}
          </span>
        </span>
      ))}
    </>
  );
}

function PreviewCell({ project, pullsLive }: { project: BoardProject; pullsLive: boolean }) {
  const stalePr = !pullsLive && project.prUrl && !project.pullRequests.some((pull) => pull.url === project.prUrl);
  if (project.previews.length === 0 && project.pullRequests.length === 0 && !stalePr) {
    return <span className="muted">None yet</span>;
  }
  const extra = project.previews.length - 3;
  return (
    <div className="stack">
      <PullLinks pulls={project.pullRequests} />
      {stalePr && project.prUrl ? <Out href={project.prUrl}>Snapshot pull request</Out> : null}
      <PreviewLinks previews={project.previews} />
      {extra > 0 ? (
        <Link href={`/previews#row-${project.id}`}>
          {extra} more {extra === 1 ? "preview" : "previews"}
        </Link>
      ) : null}
      {project.previewNote ? <span className="muted">{project.previewNote}</span> : null}
    </div>
  );
}

function LiveCell({ project }: { project: BoardProject }) {
  const production = project.production;
  const sameHost = production?.url && project.liveUrl ? hostOf(production.url) === hostOf(project.liveUrl) : false;
  if (!project.liveUrl && !project.staleUrl && !project.customDomain && !production) {
    return <span className="muted">None</span>;
  }
  return (
    <div className="stack">
      {project.liveUrl ? <Out href={project.liveUrl}>{hostOf(project.liveUrl)}</Out> : null}
      {production?.url && !sameHost ? <Out href={production.url}>{hostOf(production.url)}</Out> : null}
      {production ? (
        <span className={`deploy deploy-${production.state}`}>
          {deployLine(production.state, production.commitShort, production.deployedAtIst)}
        </span>
      ) : null}
      {project.customDomain ? (
        <span className="muted">Custom domain {project.customDomain} is not the live host.</span>
      ) : null}
      {project.staleUrl ? (
        <span className="muted">
          Stale host still responds: <Out href={project.staleUrl}>{hostOf(project.staleUrl)}</Out>
        </span>
      ) : null}
    </div>
  );
}

function DomainPhase({ domain }: { domain: Domain }) {
  if (typeof domain.phaseNumber === "number") {
    return (
      <div className="stack">
        <strong className="num">{domain.phaseNumber}</strong>
        <span className="muted">{domain.phase}</span>
      </div>
    );
  }
  if (domain.attention) {
    return (
      <div className="stack">
        <span>Not set</span>
        <span className="muted">{domain.phase}</span>
      </div>
    );
  }
  return <span className="muted">{domain.phase}</span>;
}

export function Board({
  feed,
  view,
  fresh,
  showLock,
}: {
  feed: BoardFeed;
  view: "all" | "attention" | "previews";
  fresh: boolean;
  showLock: boolean;
}) {
  const attentionIds = new Set(feed.attention.filter((item) => item.kind !== "domain").map((item) => item.id));
  const projects =
    view === "attention"
      ? feed.projects.filter((project) => attentionIds.has(project.id))
      : view === "previews"
        ? feed.projects.filter((project) => project.previews.length > 0 || project.pullRequests.length > 0)
        : feed.projects;
  const vercelCount = feed.projects.filter((project) => project.scope !== "separate").length;
  const domains = [...feed.domains]
    .filter((domain) => (view === "attention" ? Boolean(domain.attention) : true))
    .sort((a, b) => {
      const attentionGap = Number(Boolean(b.attention)) - Number(Boolean(a.attention));
      return (
        attentionGap ||
        (priorityOrder[a.priority] ?? 9) - (priorityOrder[b.priority] ?? 9) ||
        a.domain.localeCompare(b.domain)
      );
    });
  const pullsLive = feed.sources.pulls === "live";

  return (
    <main id="content" className="wrap">
      <header className="page-head">
        <p className="kicker">Dholera Work Board</p>
        <h1>Domains and what&apos;s happening</h1>
        <p className="source-line" role="status" data-mode={feed.mode}>
          {feed.sourceLabel}
        </p>
        <p className="lede">
          {vercelCount} Vercel projects on team gaiadholerarealestate-7968, plus the domain list. Dholera Atlas is
          listed so it is not treated as a deploy. Sunil manages it separately. Open a live site or a preview from the
          row.
        </p>
        <p className="muted">
          Checked <time dateTime={feed.generatedAt}>{feed.generatedAtIst}</time>.
          {fresh ? " This view skipped the cache." : " The server cache is about 2 minutes."} Snapshot date{" "}
          <time dateTime={feed.updated}>{feed.updated}</time>.
        </p>
        {feed.warnings.length > 0 ? (
          <ul className="warnings">
            {feed.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        ) : null}
        <div className="tool-row">
          <nav className="filters" aria-label="Filter the board">
            <Link href={paths.all} aria-current={view === "all" ? "page" : undefined}>
              All
            </Link>
            <Link href={paths.attention} aria-current={view === "attention" ? "page" : undefined}>
              Needs attention
              <span className="count">{feed.attention.length}</span>
            </Link>
            <Link href={paths.previews} aria-current={view === "previews" ? "page" : undefined}>
              Previews
              <span className="count">{feed.previews.length}</span>
            </Link>
            <Link href="/tv">Wall screen</Link>
            <Link href="/meetings">Meetings</Link>
          </nav>
          <form action="/refresh" method="get">
            <input type="hidden" name="next" value={paths[view]} />
            <button type="submit">Refresh</button>
          </form>
          {showLock ? (
            <form action="/api/logout" method="post">
              <button type="submit">Lock</button>
            </form>
          ) : null}
        </div>
        {feed.godaddy_alert ? <p className="alert">{feed.godaddy_alert}</p> : null}
        {feed.bots.length > 0 ? (
          <details className="bots">
            <summary>Registry bots ({feed.bots.length})</summary>
            <ul>
              {feed.bots.map((bot) => (
                <li key={bot.id}>
                  <strong>{bot.name}</strong>
                  <span className="muted">
                    {" "}
                    {bot.ownedPhases.length > 0 ? `Phase ${bot.ownedPhases.join(", ")}` : "No phase listed"}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </header>

      {view !== "previews" ? (
        <section className="summary" aria-labelledby="attention-heading">
          <h2 id="attention-heading">Needs attention</h2>
          {feed.attention.length === 0 ? <p className="muted">Nothing is flagged.</p> : null}
          <ul className="attention-list">
            {feed.attention.map((item) => (
              <li key={`${item.kind}-${item.id}`}>
                <StatusBits status={item.status} attention={item.attention} />
                <div>
                  <strong>{item.name}</strong>
                  <p className="muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {view === "previews" ? (
        <section id="preview-list" aria-labelledby="previews-heading">
          <h2 id="previews-heading">Previews</h2>
          <p className="muted section-note">
            {feed.previews.length === 0
              ? "No recent preview deployments."
              : `${feed.previews.length} recent preview ${feed.previews.length === 1 ? "URL" : "URLs"}. Open any of them from here.`}
          </p>
          {feed.previews.length > 0 ? (
            <div className="table-wrap">
              <table className="board-table">
                <caption className="sr-only">Recent preview deployments with branch, pull request, and state</caption>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Preview</th>
                    <th scope="col">Branch</th>
                    <th scope="col">Pull request</th>
                    <th scope="col">State</th>
                    <th scope="col">When</th>
                  </tr>
                </thead>
                <tbody>
                  {feed.previews.map((preview) => (
                    <tr key={preview.id} id={`preview-${preview.id}`}>
                      <th scope="row">{preview.projectName}</th>
                      <td>
                        {preview.url ? <Out href={preview.url}>{hostOf(preview.url)}</Out> : <span className="muted">None yet</span>}
                      </td>
                      <td>{preview.branch ?? <span className="muted">None</span>}</td>
                      <td>
                        {preview.prUrl && preview.prNumber ? (
                          <Out href={preview.prUrl}>{`PR #${preview.prNumber}`}</Out>
                        ) : (
                          <span className="muted">None</span>
                        )}
                      </td>
                      <td>
                        <span className={`deploy deploy-${preview.state}`}>{deployStateLabel(preview.state)}</span>
                      </td>
                      <td className="num">{preview.deployedAtIst ?? <span className="muted">Not set</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {feed.unassignedPulls.length > 0 ? (
            <div className="unassigned">
              <h3>Open pull requests without a matching preview</h3>
              <ul className="attention-list">
                {feed.unassignedPulls.map((pull) => (
                  <li key={`${pull.repo}#${pull.number}`}>
                    <Out href={pull.url}>{`PR #${pull.number}`}</Out>
                    <div>
                      <strong>
                        {pull.repo}
                        {pull.branch ? ` / ${pull.branch}` : ""}
                      </strong>
                      <p className="muted">{pull.title}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <p className="muted section-note">
          {view === "attention"
            ? `${projects.length} shown.`
            : view === "previews"
              ? `${projects.length} with a preview or an open pull request.`
              : `${vercelCount} on Vercel. Dholera Atlas is separate and not deployed.`}
        </p>
        <div className="table-wrap">
          <table className="board-table">
            <caption className="sr-only">Projects with phase, live URL, preview, owner, and drift</caption>
            <thead>
              <tr>
                <th scope="col">Site</th>
                <th scope="col">Phase</th>
                <th scope="col">Vercel project</th>
                <th scope="col">Live URL</th>
                <th scope="col">Latest preview / PR</th>
                <th scope="col">Owner</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} id={`row-${project.id}`} className={project.attention ? "attention" : undefined}>
                  <th scope="row">
                    <div className="stack">
                      <span>{project.name}</span>
                      {project.code ? <span className="muted">{project.code}</span> : null}
                      <span className="muted">{project.happening}</span>
                    </div>
                  </th>
                  <td className="num">{phaseText(project)}</td>
                  <td>
                    {project.vercelProject ? (
                      <Out href={vercelDash(project.vercelProject)}>{project.vercelProject}</Out>
                    ) : (
                      <span className="muted">None</span>
                    )}
                  </td>
                  <td>
                    <LiveCell project={project} />
                  </td>
                  <td>
                    <PreviewCell project={project} pullsLive={pullsLive} />
                  </td>
                  <td>{project.owner ?? "Not set"}</td>
                  <td>
                    <StatusBits status={project.status} attention={project.attention} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {view === "previews" ? null : (
        <section id="domains" aria-labelledby="domains-heading">
          <h2 id="domains-heading">Domain inventory ({domains.length})</h2>
          <div className="table-wrap">
            <table className="board-table">
              <caption className="sr-only">Domains with phase, Vercel project, live URL, and drift</caption>
              <thead>
                <tr>
                  <th scope="col">Domain</th>
                  <th scope="col">Status</th>
                  <th scope="col">Phase</th>
                  <th scope="col">Vercel project</th>
                  <th scope="col">Live URL</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {domains.map((domain) => {
                  const sameHost = domain.liveUrl ? hostOf(domain.liveUrl) === domain.domain : false;
                  return (
                    <tr key={domain.domain} className={domain.attention ? "attention" : undefined}>
                      <th scope="row">
                        {sameHost && domain.liveUrl ? (
                          <Out href={domain.liveUrl}>{domain.domain}</Out>
                        ) : domain.attention ? (
                          domain.domain
                        ) : (
                          <Out href={`https://${domain.domain}`}>{domain.domain}</Out>
                        )}
                        <div className="muted">{registrarLabel(domain.registrar)}</div>
                      </th>
                      <td>
                        <StatusBits status={domain.status} attention={domain.attention} />
                      </td>
                      <td>
                        <DomainPhase domain={domain} />
                      </td>
                      <td>
                        {domain.vercelProject ? (
                          <Out href={vercelDash(domain.vercelProject)}>{domain.vercelProject}</Out>
                        ) : (
                          <span className="muted">{domain.attention ? "None" : ""}</span>
                        )}
                      </td>
                      <td>
                        {domain.liveUrl ? (
                          <Out href={domain.liveUrl}>{hostOf(domain.liveUrl)}</Out>
                        ) : (
                          <span className="muted">{domain.attention ? "None" : ""}</span>
                        )}
                      </td>
                      <td className="muted">
                        {domain.notes || "None"}
                        {domain.expires ? <div>Expires {domain.expires}</div> : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}
