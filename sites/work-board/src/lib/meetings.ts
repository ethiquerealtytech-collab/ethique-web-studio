/**
 * Meeting notes for the board. One file per meeting in sites/work-board/meetings/YYYY-MM-DD.json.
 * The /meetings page is built from those files, so a new commit with a new file is all it takes.
 * The page sits behind the board's Google sign-in like every other page. Never put notes on a public site.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type NextStep = { task: string; owner: string; due: string | null };
export type Meeting = {
  date: string;
  title: string;
  attendees: string[];
  topics: string[];
  decisions: string[];
  nextSteps: NextStep[];
  file: string;
};

const isDate = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((s): s is string => typeof s === "string" && s.trim() !== "").map((s) => s.trim()) : [];

/** Reads one meeting file. Returns null with a reason when the file does not follow the format. */
export function parseMeeting(raw: unknown, file: string): { meeting: Meeting | null; problem: string | null } {
  if (!raw || typeof raw !== "object") return { meeting: null, problem: `${file}: not a JSON object` };
  const r = raw as Record<string, unknown>;
  if (!isDate(r.date)) return { meeting: null, problem: `${file}: "date" must be YYYY-MM-DD` };
  if (typeof r.title !== "string" || !r.title.trim()) return { meeting: null, problem: `${file}: "title" is missing` };
  const stepsRaw = r.next_steps ?? r.nextSteps;
  const nextSteps: NextStep[] = Array.isArray(stepsRaw)
    ? stepsRaw
        .map((s) => {
          if (typeof s === "string") return { task: s.trim(), owner: "Not set", due: null };
          if (!s || typeof s !== "object") return null;
          const o = s as Record<string, unknown>;
          const task = typeof o.task === "string" ? o.task.trim() : typeof o.step === "string" ? o.step.trim() : "";
          if (!task) return null;
          return {
            task,
            owner: typeof o.owner === "string" && o.owner.trim() ? o.owner.trim() : "Not set",
            due: isDate(o.due) ? o.due : null,
          };
        })
        .filter((s): s is NextStep => s !== null)
    : [];
  return {
    meeting: {
      date: r.date,
      title: r.title.trim(),
      attendees: strings(r.attendees),
      topics: strings(r.topics),
      decisions: strings(r.decisions),
      nextSteps,
      file,
    },
    problem: null,
  };
}

/** Newest first. Files that do not parse are listed in problems, never shown half-read. */
export function readMeetings(dir: string): { meetings: Meeting[]; problems: string[] } {
  let names: string[];
  try {
    names = readdirSync(dir).filter((n) => /^\d{4}-\d{2}-\d{2}.*\.json$/.test(n));
  } catch {
    return { meetings: [], problems: [] };
  }
  const meetings: Meeting[] = [];
  const problems: string[] = [];
  for (const name of names) {
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(join(dir, name), "utf8"));
    } catch {
      problems.push(`${name}: not valid JSON`);
      continue;
    }
    const { meeting, problem } = parseMeeting(raw, name);
    if (meeting) meetings.push(meeting);
    if (problem) problems.push(problem);
  }
  meetings.sort((a, b) => (a.date === b.date ? b.file.localeCompare(a.file) : b.date.localeCompare(a.date)));
  return { meetings, problems };
}

export function meetingDateText(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}
