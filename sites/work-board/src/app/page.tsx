import data from "@/data/portfolio.json";

const statusColor: Record<string, string> = {
  live: "var(--ok)",
  building: "var(--warn)",
  planned: "var(--hot)",
  parked: "var(--idle)",
};

export default function Home() {
  const domains = [...data.domains].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 } as Record<string, number>;
    return (order[a.priority] ?? 9) - (order[b.priority] ?? 9) || a.domain.localeCompare(b.domain);
  });

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 20px 64px" }}>
      <header style={{ marginBottom: 36 }}>
        <p style={{ color: "var(--muted)", fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase" }}>
          Ops board · updated {data.updated}
        </p>
        <h1 style={{ margin: "8px 0 12px", fontSize: 36, letterSpacing: "-0.03em" }}>
          Domains & what&apos;s happening
        </h1>
        <p style={{ color: "var(--muted)", maxWidth: 640, lineHeight: 1.5 }}>
          Source: {data.source}. Edit <code>src/data/portfolio.json</code> to update status.
        </p>
        {data.godaddy_alert ? (
          <p style={{ marginTop: 14, padding: "10px 14px", background: "#2a1c12", border: "1px solid #5a3a1f", color: "#f0c48a", borderRadius: 8 }}>
            {data.godaddy_alert}
          </p>
        ) : null}
      </header>

      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontSize: 18, marginBottom: 14 }}>Active projects</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {data.projects.map((p) => (
            <article key={p.id} style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12, padding: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <strong>{p.name}</strong>
                <span style={{ color: statusColor[p.status] || "var(--muted)", textTransform: "uppercase", fontSize: 12, letterSpacing: "0.08em" }}>
                  {p.status}
                </span>
              </div>
              <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{p.happening}</p>
              <p style={{ margin: "8px 0 0", fontSize: 13 }}>
                <a href={p.url} target="_blank" rel="noreferrer" style={{ color: "#8ec8ff" }}>{p.url}</a>
                <span style={{ color: "var(--muted)" }}> · {p.code}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: 18, marginBottom: 14 }}>
          Domain inventory ({domains.length})
        </h2>
        <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "var(--panel)", textAlign: "left" }}>
                <th style={{ padding: 12, borderBottom: "1px solid var(--line)" }}>Domain</th>
                <th style={{ padding: 12, borderBottom: "1px solid var(--line)" }}>Status</th>
                <th style={{ padding: 12, borderBottom: "1px solid var(--line)" }}>What&apos;s happening</th>
                <th style={{ padding: 12, borderBottom: "1px solid var(--line)" }}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d) => (
                <tr key={d.domain}>
                  <td style={{ padding: 12, borderBottom: "1px solid var(--line)", whiteSpace: "nowrap" }}>
                    <a href={`https://${d.domain}`} target="_blank" rel="noreferrer">{d.domain}</a>
                    <div style={{ color: "var(--muted)", fontSize: 12 }}>{d.registrar}</div>
                  </td>
                  <td style={{ padding: 12, borderBottom: "1px solid var(--line)", color: statusColor[d.status] || "var(--muted)", textTransform: "uppercase", fontSize: 12, letterSpacing: "0.06em" }}>
                    {d.status}
                  </td>
                  <td style={{ padding: 12, borderBottom: "1px solid var(--line)", color: "var(--muted)" }}>
                    {d.phase}
                    {d.vercel ? (
                      <div><a href={d.vercel} target="_blank" rel="noreferrer" style={{ color: "#8ec8ff" }}>{d.vercel}</a></div>
                    ) : null}
                  </td>
                  <td style={{ padding: 12, borderBottom: "1px solid var(--line)", color: "var(--muted)" }}>
                    {d.notes || "—"}
                    {d.expires ? <div>Expires {d.expires}</div> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
