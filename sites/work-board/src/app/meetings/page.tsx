import type { Metadata } from "next";
import Link from "next/link";
import { join } from "node:path";
import { meetingDateText, readMeetings } from "@/lib/meetings";

export const metadata: Metadata = {
  title: "Meetings",
  robots: { index: false, follow: false },
};

// Read from meetings/*.json when the board builds. A new meeting file in a commit rebuilds this page.

export default function MeetingsPage() {
  const { meetings, problems } = readMeetings(join(process.cwd(), "meetings"));
  return (
    <main id="content" className="wrap">
      <header className="page-head">
        <p className="kicker">Dholera Work Board</p>
        <h1>Meetings</h1>
        <p className="lede">Sync Up - Websites, newest first. Decisions and next steps with owners. For the team only.</p>
        <p className="muted">
          <Link href="/">Back to the board</Link>
        </p>
        {problems.length > 0 ? (
          <ul className="warnings">
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
      </header>
      {meetings.length === 0 ? (
        <p className="muted" role="status">No meeting notes yet. Add a file to sites/work-board/meetings/.</p>
      ) : (
        <ol className="meetings">
          {meetings.map((m) => (
            <li key={m.file} className="meeting">
              <article aria-labelledby={`m-${m.file}`}>
                <h2 id={`m-${m.file}`}>
                  <time dateTime={m.date}>{meetingDateText(m.date)}</time>
                  <span className="meeting-title">{m.title}</span>
                </h2>
                {m.time || m.attendees.length ? (
                  <p className="muted">
                    {m.time ? m.time : null}
                    {m.time && m.attendees.length ? " · " : null}
                    {m.attendees.length ? `With ${m.attendees.join(", ")}` : null}
                  </p>
                ) : null}
                {m.topics.length ? (
                  <>
                    <h3>Talked about</h3>
                    {m.topics.map((g, i) => (
                      <div key={`${g.heading}-${i}`} className="meeting-topic">
                        {g.heading ? <p className="meeting-topic-head">{g.heading}</p> : null}
                        <ul>{g.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                      </div>
                    ))}
                  </>
                ) : null}
                {m.decisions.length ? (
                  <>
                    <h3>Decided</h3>
                    <ul>{m.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
                  </>
                ) : null}
                {m.nextSteps.length ? (
                  <>
                    <h3>Next steps</h3>
                    <div className="table-wrap">
                      <table className="board-table meeting-steps">
                        <thead>
                          <tr><th scope="col">Step</th><th scope="col">Owner</th><th scope="col">By</th></tr>
                        </thead>
                        <tbody>
                          {m.nextSteps.map((s) => (
                            <tr key={`${s.task}-${s.owner}`}>
                              <td>{s.task}</td>
                              <td>{s.owner}</td>
                              <td>{s.due ? <time dateTime={s.due}>{meetingDateText(s.due)}</time> : "-"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
