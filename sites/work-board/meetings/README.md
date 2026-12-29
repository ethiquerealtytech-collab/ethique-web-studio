# Meeting notes (internal)

One file per meeting: `YYYY-MM-DD.json` (add `-2` for a second meeting on the same day). The board's `/meetings` page lists them newest first. A commit with a new file rebuilds the board. No code change needed.

These notes are for the team only. The board page sits behind Google sign-in. Never copy them to a public site.

```json
{
  "date": "2026-12-28",
  "title": "Sync Up - Websites",
  "attendees": ["Sunil", "Vaibhav", "Bansi"],
  "topics": ["What was talked about, one line each"],
  "decisions": ["What was decided, one line each"],
  "next_steps": [{ "task": "What to do", "owner": "Who", "due": "2026-12-31" }]
}
```

`due` is optional. A file that does not follow this shape is listed as a warning at the top of the page and not shown.
