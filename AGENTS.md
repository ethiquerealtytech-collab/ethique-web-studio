# Agent & developer instructions

This file is binding for every human developer and every coding agent working in this repository.

## Non-negotiable operating standard

**Do not develop blindly.** Before writing or changing production code, you must pause, think twice, and justify the work.

Any change to this codebase is incomplete unless it also leaves the **supporting agent infrastructure** better than you found it (skills, prompts, docs, checklists, and repo instructions) whenever that is relevant.

Development here is not “ship a feature and leave.” Development here is continuous professional improvement of:

1. The product / code
2. The prompts and skills that guide future work
3. The docs and process that prevent repeated mistakes

If you cannot explain how your change improves at least one of those layers (and does not degrade the others), stop and rethink.

---

## Sync with remote before you resume (primary · mandatory)

If you are starting work after a break of about **1 hour or more** (including a new day, a new session, or returning after lunch / another task), you **must** sync with remote **before** editing, committing, or asking an agent to code.

**Do this first, every time you resume:**

```bash
git fetch --all --prune
git status
git pull --ff-only
```

- If `--ff-only` fails, stop. Resolve divergence with the human before writing code. Do not force-push.
- If the repo has a second remote (for example `gaia` + `origin`), fetch/pull the branch you will work on from the remote that is source of truth for that branch.
- Agents: if the session is clearly a resume after idle time, or the user is starting fresh after hours away, run the sync yourself (or insist the human does) before any file edits.
- Skipping pull “because I only have a small change” is out of process.

This rule sits above feature work. Stale local trees cause overwrite fights and bad deploys.

---

## Domains inventory + GoDaddy MCP (required)

This repo’s root `DOMAINS.md` tracks **Ethique brand domains only** (ethique*, eliquedholera, and Ethique aliases). Dholera / DSIR domains live in `swan-engine/DOMAINS.md`. Funnel host mapping for `ethiquegroup.com` also lives in `dholera-funnels/DOMAINS.md`. Other brands live in `entique-realty-work-base/DOMAINS.md`.

- **Read `DOMAINS.md` before** Ethique domain, DNS, deploy-host, SEO canonical, or “is this name free?” work.
- **Every app under `sites/` must have a `DOMAIN.md`** stating primary domain and any redirects (for example `.in` → `.com`). Create or update that file when the site’s host mapping changes.
- **`ethiquegroup.com` is live for `dholera-funnels`.** Keep this inventory and `dholera-funnels/DOMAINS.md` aligned when that host mapping changes.
- **Update `DOMAINS.md` in the same change** when you buy, park, point, redirect, drop, or reassign an Ethique domain.
- **Use GoDaddy MCP** at `https://mcp.godaddy.com` (Cursor MCP server name `godaddy`) to check availability, suggest names, list owned domains, and read domain details. Public discovery works anonymously. Sign in when a tool needs account data or write permission.
- **Never invent ownership.** If MCP and `DOMAINS.md` disagree, trust MCP + the human, then fix the file.
- **Confirm before purchase, mailbox provisioning, or other write actions.** Cart / checkout can charge money.
- DNS edits and deep domain management may still need the GoDaddy agent skill / console (`gddy`); MCP covers discovery and account domain tools as documented by GoDaddy.

Setup (once per machine):

```bash
npx add-mcp https://mcp.godaddy.com --name godaddy
```

Or in `~/.cursor/mcp.json`:

```json
"godaddy": { "url": "https://mcp.godaddy.com" }
```

Then reconnect / authenticate the GoDaddy MCP in Cursor when protected tools are needed.

---

## Think twice gate (required before coding)

Before implementing, answer these out loud (or in the PR / session notes):

1. **Why now?** What problem are we solving, and for whom?
2. **What skill applies?** Which installed project skill(s) should steer this work? Name them.
3. **What could go wrong?** Regressions, SEO, a11y, performance, brand, deploy author, secrets.
4. **What will we leave better?** Code quality, tests, docs, skill notes, AGENTS.md, checklists.
5. **Is this the smallest professional change?** Prefer focused diffs over drive-by rewrites.
6. **What is the conversion job?** Name it in five words. Does the first screen advance it? (See `CONVERSION.md`.)

If you skip this gate, you are out of process.

---

---

## Conversion optimisation (required)

Visitor-facing and user-facing UI must be built to **convert** (or, for internal tools, to complete the next useful action), not only to look premium.

**Read and follow `CONVERSION.md` in this repo** before shipping page, section, funnel, or CTA work.

Hard rules:

- Name the **one conversion job** in five words before designing or writing.
- First screen: brand/offer + value (facts / possibilities) + primary CTA that does the real job.
- Order: value → balanced curiosity → ask. No fake scarcity or return promises.
- Relevant images only. No chapter chrome (`01 · Opening`). No designer slang as marketing copy.
- Mobile: headline + value + primary CTA must work without hunting.
- If aesthetics and conversion conflict, **conversion and ethics win**.

When rewriting a weak page, run the critique checklist in `CONVERSION.md` and fix block-level issues first.

---

## Skills-first development (required)

Project skills live under `.agents/skills/` (and agent copies). They exist to raise the bar. Use them.

**Full website workflow (install order, design-plan gate, starter prompt shape, pre-share checks) lives in `WEBSITE-WORKFLOW.md`. Follow it for any new page or major redesign.**

- **Before UI / motion / landing / copy work:** load and follow relevant skills (`frontend-design`, `design-taste-frontend`, `web-design-guidelines`, `antislop-copywriting` + `antislop-copywriting-dxiiren` for visitor-facing text, GSAP / Emil / Three.js as applicable; Impeccable for visual review).
- **Design plan gate:** for new pages or major redesigns, show fonts, colours, section layout, and the one special moment, then wait for human OK before coding (unless already approved this session).
- **Suggest skill usage** when a request would benefit from a skill that is installed but unused. Do not silently ignore them.
- **Propose skill / prompt improvements** when you hit a gap, ambiguity, or repeated failure mode. Prefer updating skill docs, `WEBSITE-WORKFLOW.md`, or this AGENTS.md over tribal knowledge in chat.
- **Never treat skills as optional decoration.** If a skill conflicts with a hard product constraint, call out the conflict explicitly and resolve it deliberately.

### Install skills per repo (not shared)

Skills are **not** shared across repos. Install them separately inside each git repo (and each site app directory you open as a project). Canonical command list: `WEBSITE-WORKFLOW.md`.

```bash
npx skills add anthropics/skills --skill frontend-design --all
npx skills add Leonxlnx/taste-skill@design-taste-frontend --all
npx impeccable install
npx skills add miqdadbadjuber/anti-slop --skill antislop-copywriting --all
# antislop-copywriting-dxiiren: already installed under .agents/skills/ (from dxiiren optional pack; do not bare-add project-skeleton --all)
npx skills add nextlevelbuilder/ui-ux-pro-max-skill --all
npx skills add https://github.com/greensock/gsap-skills --all
npx skills@latest add emilkowalski/skills --all
npx skills add cloudai-x/threejs-skills --all
npx skills add vercel-labs/agent-skills@web-design-guidelines --all
npx skills add MengTo/Skills --all
```

Do not copy `.agents/` between repos as a substitute for `npx skills add` in that repo.

---

## Continuous improvement of agent infra

Every meaningful session should leave breadcrumbs for the next professional:

- Fix or extend outdated instructions in `AGENTS.md`, README, studio docs, or skill references when you discover drift.
- If you invent a useful checklist, decision rule, or anti-pattern note, write it down in-repo.
- Prefer durable repo artifacts over one-off chat answers.
- When you correct a mistake, encode the prevention (doc, skill note, lint, test, or checklist) so it does not recur.

**Definition of done** for non-trivial work includes: code works **and** future agents/developers are less likely to mess up the same area.

---

## Learn from mistakes · stay open to feedback

We improve by iteration, not ego.

- **Treat mistakes as signal.** When something breaks, ships poorly, or gets corrected, capture what went wrong and what “better next time” looks like (in docs, skills, tests, or this file).
- **Stay open to feedback.** Human review, user reactions, deploy failures, SEO/a11y notes, and peer critique override prior assumptions. Do not defend a weak approach just because it was already coded.
- **Update the path when a better one appears.** If a cleaner architecture, clearer prompt, stronger skill usage, or simpler UX becomes obvious, say so and steer toward it. “We already started” is not a reason to keep a worse plan.
- **Prefer the best professional path available now**, even if that means revising earlier work in this session. Continuous improvement beats sunk-cost stubbornness.
- **Close the loop.** After feedback or a mistake: fix the issue, record the lesson, and adjust process/skills so the same miss is harder to repeat.

---

## Git commit identity (required)

Hobby Vercel blocks deploys when the commit author is not the Gaia GitHub user on these private / linked repos.

**Every commit in this repo must use:**

```bash
git config --local user.name "gaiarealestate"
git config --local user.email "gaia.dholerarealestate@gmail.com"
```

- `user.name`: `gaiarealestate`
- `user.email`: `gaia.dholerarealestate@gmail.com`

Do **not** commit as `vaibhavgt`, `ethiquerealtytech-collab`, or any other account.  
Verify with `git log -1 --format='%an <%ae>'` before pushing.

---

## Language & copy (required)

Target readers are mostly in India. **Write like a clear human on WhatsApp or a site visit, not like a brochure robot.**

- **Speak test:** Before shipping a headline or lead, ask: “Would a normal buyer say or understand this in one read?” If it sounds like UI jargon or brand poetry, rewrite.
- **Never use the em dash (`—`).** It looks AI-written. Use a comma, period, colon, or parentheses instead. Also avoid en dashes (`–`) in marketing copy unless needed in a number range (like 2024-2026).
- **Keep words short and plain.** No heavy or fancy words. Prefer everyday words an Indian reader understands quickly (including first-time land / SIR researchers).
- **Short sentences.** One idea per sentence when you can. Cut filler.
- **No fake-smart tone.** Avoid buzzwords and ornate phrasing that sounds generated.
- **Do not invent UI theatre language.** Ban lines like “Scroll the filmstrip”, “Corridor in view”, “comes online”, “anchors shaping…”, “spine”, or other designer slang in customer-facing copy. Tell people what the places are and what to do in plain words (“Tap a place…”, “Places that matter around Dholera”).
- Apply this to **UI copy, README, marketing pages, session scripts, and agent-written docs** in this repo.

Bad: `Scroll the filmstrip: expressway, airport…`  
Good: `Expressway, airport, civic works, and the port. Tap a place for a short note.`

Bad: `Know the region — then decide with clarity.`  
Good: `Know the region. Then decide with clarity.`

---

## Ethique Realty SEO (go-live)

For `sites/ethique-realty`, follow `sites/ethique-realty/SEO.md` and `sites/ethique-realty/DOMAIN.md`.

- Prefer genuine metadata, hreflang, sitemap/robots, and factual JSON-LD.
- Locales: EN + HI primary homes; GU + MR secondary but real pages with reciprocal hreflang. Do not invent hreflang for missing story translations.
- Canonical host is `ethiquerealty.com`. `.in` and `www` redirect. Do not index a second host.
- Do not add keyword stuffing, fake reviews, or thin doorway pages.
- Keep `/experiment` noindex and out of the sitemap.
- After deploy: Search Console + sitemap submit, Rich Results test, social preview check.

---

## Professional bar

- Prefer clarity over cleverness.
- Prefer reversible, reviewable commits.
- Prefer evidence (build, lint, browser check) over assumption.
- Prefer matching existing architecture over introducing parallel systems.
- Refuse sloppy “AI slop” UI, invented facts, and unowned secrets.

If pressed to rush past this file: push back once, document the risk, then proceed only with explicit human override.
