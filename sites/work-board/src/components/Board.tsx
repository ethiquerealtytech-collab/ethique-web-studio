import Link from "next/link";
import raw from "@/data/portfolio.json";
import type { Attention, Domain, Portfolio, Project } from "@/data/types";

const data = raw as Portfolio;

const statusLabel: Record<string, string> = {
  live: "Live",
  drift: "Needs attention",
  legacy: "Legacy cleanup",
  separate: "Not deployed",
  parked: "Parked",
  planned: "Planned",
  building: "Building",
};

const attentionLabel: Record<Attention, string> = {
  dns: "DNS drift",
  legacy: "Legacy cleanup",
  missing: "Does not resolve",
  check: "Needs a check",
};

const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

function host(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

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

function phaseText(project: Project) {
  if (typeof project.phase === "number") return String(project.phase);
  if (project.scope === "public") return "Not set";
  return "n/a";
}

function needsProject(project: Project) {
  return Boolean(project.attention) || project.status === "drift" || project.status === "legacy";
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

function PreviewCell({ project }: { project: Project }) {
  if (!project.previewUrl && !project.prUrl) {
    return <span className="muted">None yet</span>;
  }
  return (
    <div className="stack">
      {project.prUrl ? <Out href={project.prUrl}>Pull request</Out> : null}
      {project.previewUrl ? <Out href={project.previewUrl}>Preview</Out> : null}
      {project.previewNote ? <span className="muted">{project.previewNote}</span> : null}
    </div>
  );
}

function LiveCell({ project }: { project: Project }) {
  if (!project.liveUrl && !project.staleUrl && !project.customDomain) {
    return <span className="muted">None</span>;
  }
  return (
    <div className="stack">
      {project.liveUrl ? <Out href={project.liveUrl}>{host(project.liveUrl)}</Out> : null}
      {project.customDomain ? (
        <span className="muted">Custom domain {project.customDomain} is not the live host.</span>
      ) : null}
      {project.staleUrl ? (
        <span className="muted">
          Stale host still responds: <Out href={project.staleUrl}>{host(project.staleUrl)}</Out>
        </span>
      ) : null}
    </div>
  );
}

function DomainPhase({ domain }: { domain: Domain }) {
  if (typeof domain.phaseNumber === "number") {
    return (
      <div className="stack">
        <strong>{domain.phaseNumber}</strong>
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

export function Board({ attentionOnly }: { attentionOnly: boolean }) {
  const projects = attentionOnly ? data.projects.filter(needsProject) : data.projects;
  const vercelCount = data.projects.filter((project) => project.scope !== "separate").length;
  const attentionProjects = data.projects.filter(needsProject);
  const flaggedDomains = new Set(
    attentionProjects.map((project) => project.customDomain).filter((domain): domain is string => Boolean(domain)),
  );
  const attentionDomains = data.domains.filter(
    (domain) => domain.attention && !flaggedDomains.has(domain.domain),
  );
  const domains = [...data.domains]
    .filter((domain) => (attentionOnly ? Boolean(domain.attention) : true))
    .sort((a, b) => {
      const attentionGap = Number(Boolean(b.attention)) - Number(Boolean(a.attention));
      return (
        attentionGap ||
        (priorityOrder[a.priority] ?? 9) - (priorityOrder[b.priority] ?? 9) ||
        a.domain.localeCompare(b.domain)
      );
    });

  return (
    <main className="wrap">
      <header className="page-head">
        <p className="kicker">
          Ops board · updated <time dateTime={data.updated}>{data.updated}</time>
        </p>
        <h1>Domains and what&apos;s happening</h1>
        <p className="lede">
          {vercelCount} Vercel projects on team gaiadholerarealestate-7968, plus the domain list.
          Dholera Atlas is listed so it is not treated as a deploy. Sunil manages it separately.
        </p>
        <p className="muted">Source: {data.source}. Edit <code>src/data/portfolio.json</code> to update status.</p>
        <nav className="filters" aria-label="Filter the board">
          <Link href="/" aria-current={attentionOnly ? undefined : "page"}>
            All
          </Link>
          <Link href="/attention" aria-current={attentionOnly ? "page" : undefined}>
            Needs attention
            <span className="count">
              {attentionProjects.length + data.domains.filter((domain) => domain.attention).length}
            </span>
          </Link>
        </nav>
        {data.godaddy_alert ? <p className="alert">{data.godaddy_alert}</p> : null}
      </header>

      <section className="summary" aria-labelledby="attention-heading">
        <h2 id="attention-heading">Needs attention</h2>
        <ul className="attention-list">
          {attentionProjects.map((project) => (
            <li key={project.id}>
              <StatusBits status={project.status} attention={project.attention} />
              <div>
                <strong>{project.name}</strong>
                <p className="muted">{project.happening}</p>
              </div>
            </li>
          ))}
          {attentionDomains.map((domain) => (
            <li key={domain.domain}>
              <StatusBits status={domain.status} attention={domain.attention} />
              <div>
                <strong>{domain.domain}</strong>
                <p className="muted">{domain.phase}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="projects" aria-labelledby="projects-heading">
        <h2 id="projects-heading">Projects</h2>
        <p className="muted section-note">
          {attentionOnly
            ? `${projects.length} shown.`
            : `${vercelCount} on Vercel. Dholera Atlas is separate and not deployed.`}
        </p>
        <div className="table-wrap">
          <table className="board-table">
            <caption className="sr-only">Vercel projects with phase, live URL, preview, owner, and drift</caption>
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
                <tr key={project.id} className={project.attention ? "attention" : undefined}>
                  <th scope="row">
                    <div className="stack">
                      <span>{project.name}</span>
                      {project.code ? <span className="muted">{project.code}</span> : null}
                      <span className="muted">{project.happening}</span>
                    </div>
                  </th>
                  <td>{phaseText(project)}</td>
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
                    <PreviewCell project={project} />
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
                const sameHost = domain.liveUrl ? host(domain.liveUrl) === domain.domain : false;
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
                        <Out href={domain.liveUrl}>{host(domain.liveUrl)}</Out>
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
    </main>
  );
}
