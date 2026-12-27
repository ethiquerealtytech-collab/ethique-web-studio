# Dholera Work Board data

Checked 12 Dec 2026 against Vercel team `gaiadholerarealestate-7968` and the live hosts.

Internal job, in five words: spot drift and open the site.

The product name is Dholera Work Board. Keep `noindex, nofollow` on the layout. `src/app/robots.ts` stays `Disallow: /` for every listed agent.

## Live feed

The server merges three sources onto `src/data/portfolio.json`:

1. Canonical registry from `ethiquerealtytech-collab/swan-engine` (`registry/sites.json` and `registry/bots.json` on `main`) through the GitHub API.
2. Vercel projects and deployments for team `team_oEM3rB74nwIUOF9rN8WjuwZ2`.
3. Open pull requests in the `ethiquerealtytech-collab` org.

If a token is missing, or a request fails, that part falls back to the local snapshot. The page still renders. The line at the top says `Live: Vercel + GitHub` or `Snapshot mode. Add VERCEL_API_TOKEN and GITHUB_TOKEN in Vercel env vars for the live feed.`

Cache: stale 60 seconds, revalidate 120 seconds, expire 240 seconds. Use Refresh, or open a page with `?refresh=1`, to skip the cache. Refresh also clears the `work-board-feed` cache tag.

When the registry loads, its phase, repo path, and production URL override the matching snapshot row. A registry owner is applied only when the value is exactly `Sunil`, `Vaibhav`, or `bot`. Snapshot notes and an existing attention flag stay. Registry drift can add an attention flag. It does not clear one. The domain table stays on the snapshot.

Previews are the recent non-production deployments from the team list (up to 300), plus one latest production lookup for any project missing from that window. Canceled previews are hidden. Open pull requests link to a project when the preview branch matches, a changed file sits under that project's `code` path, or the repo is used by only one project.

Read env with `readEnv()` in `src/lib/env.ts`. Do not switch those reads to `process.env.NAME`. Next can inline that form at build time, and a token added later would not show up until a rebuild.

## Env vars

Set these on the Vercel project `work-board`. Do not commit the values.

| Name | Required | What it does |
| --- | --- | --- |
| `VERCEL_API_TOKEN` | For live deploys | Read-only token that can list team projects and deployments. |
| `VERCEL_TEAM_ID` | No | Defaults to `team_oEM3rB74nwIUOF9rN8WjuwZ2`. |
| `GITHUB_TOKEN` | For the registry and pull requests | Read access to `swan-engine` and the other org repos. |
| `WORK_BOARD_PASSWORD` | No | If set, pages ask for this password. If unset, the board stays open. |
| `STATUS_API_TOKEN` | No | If set, `GET /api/status` requires `Authorization: Bearer <token>`. If unset, the route is readable without a token. |

The pages stay public until `WORK_BOARD_PASSWORD` is set. `/api/status` stays public until `STATUS_API_TOKEN` is set. Set both if the board should be private.

## GET /api/status

`Websites status` and other bots can read this route. The JSON has `generatedAt`, `mode` (`live` or `snapshot`), `summary`, `projects`, `previews`, and `attention`.

`?refresh=1` skips the cache. Responses send `Cache-Control: no-store`. A wrong bearer token gets `401` and `{ "error": "Unauthorized" }`. The route does not echo tokens or upstream response bodies.

## Password gate

`src/proxy.ts` runs only when `WORK_BOARD_PASSWORD` is non-empty. A matching password sets an httpOnly cookie named `dwb_session` for 14 days. The cookie is `Secure` only on https.

These paths stay open even when the gate is on: `/login`, `/api/login`, `/api/status`, `/robots.txt`, the favicons, and Next static files. `/api/status` uses its own bearer token.

## Builds

Set the Vercel project Root Directory to `sites/work-board` so this app's `package.json` and `vercel.json` are the ones that run.

`vercel.json` sets `ignoreCommand` to `bash scripts/ignore-build.sh`.

Vercel skips the build when that script exits 0. It builds when the script exits 1 (or any other non-zero code).

The script exits 0 when `sites/work-board` is unchanged since `VERCEL_GIT_PREVIOUS_SHA`. It exits 1 when that directory changed, when the previous SHA is missing (first deploy), or when git cannot compare the SHA.

If the Root Directory has to stay the monorepo root, set the project Ignored Build Step to:

```bash
bash sites/work-board/scripts/ignore-build.sh
```

The script changes to its own app directory before the diff, so the same command is safe from either root.

## How to update the snapshot

Edit `src/data/portfolio.json`. Set `updated` to the day you check. Do not copy status from an old deploy. The live feed overrides phase, production URL, and previews when the tokens work. The snapshot is what the board shows before that, and what it keeps for domains and notes.

Fields on each project:

| Field | What to put |
| --- | --- |
| `phase` | `0` to `6`, or `null` when the phase was not confirmed. Internal, legacy, and separate rows stay `null` (the board shows n/a). |
| `vercelProject` | Vercel project name, or `null`. |
| `liveUrl` | Host that returned a real page. `null` when there is no live host. |
| `previewUrl` | Latest preview host, or `null`. Used when Vercel is not live. |
| `prUrl` | Open pull request, or `null`. Used when GitHub pull requests are not live. |
| `owner` | `Sunil`, `Vaibhav`, `bot`, or `null`. Do not guess. |
| `attention` | `dns`, `legacy`, `missing`, `check`, or `null`. |

## Eight Vercel projects

1. `ethique-web-studio`: live, phase 5 in the snapshot, `https://ethiquerealty.com`. Not `ethique-realty-seven`.
2. `swan-engine-1n7m`: live, phase 5 in the snapshot, `https://dsirgyan.com`. Repo `swan-engine`.
3. `swan-engine-dholeraplotsforsale`: live, phase 5 in the snapshot, `https://dholeraplotsforsale.com`.
4. `swan-engine-dholerainvestorsguide`: app is up on its `vercel.app` host. `dholerainvestorsguide.com` is not attached and returns `DEPLOYMENT_NOT_FOUND`. Phase left unset in the snapshot.
5. `dholera-funnels`: live, phase 6 in the snapshot, `https://ethiquegroup.com`.
6. `sunil-work-tracker`: live internal app, owner Sunil, `https://sunil-work-tracker.vercel.app`.
7. `work-board`: live internal dashboard, `https://work-board-three-chi.vercel.app`. The row name is Dholera Work Board.
8. `ethique-realty-seven`: legacy. Last deploy 6 Dec 2026. Do not point `ethiquerealty.com` here.

The registry can show a different phase. That number wins while GitHub is live. Do not "fix" the snapshot just to match a registry phase you have not checked.

## Do not

- Do not mark Dholera Atlas as deployed. Sunil manages it separately. It is not one of the eight projects. The row exists so the next edit does not turn it into a live site.
- Do not point DSIR Gyan at `dholera-sir-gyan.vercel.app` or `dholerasirgyan.com`. The first returns `DEPLOYMENT_NOT_FOUND`. The second does not resolve. The live site is `https://dsirgyan.com`.
- Do not invent a phase number. Phase 5 and 6 on the snapshot rows were set from the 12 Dec 2026 check.
- Do not invent an owner.
- Do not log `GITHUB_TOKEN`, `VERCEL_API_TOKEN`, `WORK_BOARD_PASSWORD`, or `STATUS_API_TOKEN`.
- Do not block `/robots.txt` in the password gate.

## robots.txt

`src/app/robots.ts` is the right route (`Disallow: /` for all listed agents). Keep `noindex, nofollow` on the layout. The password gate does not apply to `/robots.txt`.

Production `/robots.txt` was 404 on 12 Dec 2026 because Vercel project `work-board` had one production deployment: 1 Dec 2026, commit `ef8f581` (`Add Dholera SIR Gyan site with SEO baseline and session copy.`). That commit has no `robots.ts`. No later push to `main` created a new deployment for this project, including the 12 Dec commit that added the file.

Merging a change under `sites/work-board` should deploy this project once the Root Directory and ignore script above are in place. `/robots.txt` on `work-board-three-chi.vercel.app` starts working after that deploy.

## Checks

From `sites/work-board`:

```bash
npm test
npm run lint
npm run build
```

`npm test` covers the merger, the snapshot fallback, bearer auth on `/api/status`, and the ignore script exit codes.

## Skills

This is an internal table, not a marketing page. Use the web interface guidelines for links, focus, the skip link, labels, and the password form. Do not restyle it with the landing-page taste skill.

## Wall screen (/tv)

`/tv` shows every company website as a dot on a ring around a see-through globe, with one site at a time in a glass panel, big enough for a TV across the room. The ring turns to bring the next site to the front, and the globe glows red while a site needs action. It moves to the next site every 10 seconds and gets fresh data every 2 minutes without a page reload. Pause, Previous and Next sit under the card; Space and the arrow keys do the same. People who ask their system for less motion get a still globe and start paused. On a phone the ring shows dots, and only the current site keeps its name.

- Which sites: every public project, plus every `swan-engine-*` Vercel project. Internal tools (`work-board`, `sunil-work-tracker`) and legacy rows are left out. See `isCompanyWebsite` in `src/lib/tv.ts`.
- Which URL is checked and opened: the real domain if there is one, otherwise the newest READY branch preview (not an old `main` build on a vercel.app address). The card has an "Open the live site" or "Open the preview" button.
- Live view: under the facts the card shows the site itself in a small frame (1280 x 800 page, scaled down, cannot be clicked). Each swan-engine site allows `https://board.ethiquerealty.com` in `frame-ancestors` (rule in swan-engine AGENTS.md). Investors Guide is left as it is, and a site that still blocks framing shows a blank frame with a note. Batch 2 preview branches pick up the header when main is next merged into them.
- Groups: tap Sites, Live, Preview or Down at the top to show only that group on the ring and the card. Tap it again for all. `/tv?show=live` (or `preview`, `down`) opens a group directly, handy for a second screen.
- Up or down: one HEAD request per URL (GET if HEAD is refused), 6 second timeout, cached for about a minute. 2xx and 3xx are Up. 401 and 403 are "Behind login" (Vercel protection), not Down. 404, 5xx, a timeout or a network error are Down.
- Order: Down first, then live sites with trouble (failed deploy, domain expiring within 30 days, plan state `action`), then live sites, then previews with trouble, then previews. Live sites always come before previews.
- The globe counts live sites. The ring shows at most seven names at once (the current site and three on each side), spread evenly round it, so labels never pile up.
- Plan (design C, chosen by Sunil on 24 Dec 2026): each card shows Owner, Now, Next and Waiting on from `src/data/plans.json`, and the card frame and badge follow the plan state: green `calm`, yellow `waiting`, violet `doing`, red `action` (red also for Down or a failed deploy). The strip under the card lists what each owner is doing (`owners` in the same file).
- To change a plan: edit one row in `src/data/plans.json`, push, and the TV updates after the deploy. `match` holds Vercel project names. A row with a typo is skipped, not fatal. Tests: `src/lib/plans.test.ts`.
- Domain expiry comes from the domain table in `portfolio.json`.
- Visitors and leads show "Not set up" and "Not connected" on purpose. They need Vercel Web Analytics on each site and the AiSensy lead count by site tag (steps 2 and 4 of the live tracker plan). Do not fill them with guesses.

`/tv` sits behind the password gate when `WORK_BOARD_PASSWORD` is set. Tests: `src/lib/tv.test.ts`.

### Leads and quiet work on the wall screen (27 Dec 2026)

- **Leads today.** Each live Dholera site's `analytics.js` writes one row to Supabase `public.lead_clicks` (site slug, `whatsapp` or `call`, page path, time) when someone taps WhatsApp or Call. No name, phone or IP is stored. Sites can insert, never read. Only active `board_members` can read, so `/tv` reads with the viewer's own session cookie (`src/lib/leads.ts`, `src/app/tv/page.tsx`). Counts: since midnight India time, and the last 7 days. If the read fails the tile says "Not connected", never a made-up 0.
- These are taps, not sent messages. The AiSensy WhatsApp number (+91 98703 75378) is not the number on the sites (+91 85951 11222), so AiSensy cannot count site leads until the team picks one number.
- Card slug: `swan-engine-<x>` maps to `<x>`, `dholera-sites-<x>` maps to `dholera-<x>`, the same as `SITE` in each `analytics.js`.
- **Quiet work.** A card goes grey with "No change for N days" when its plan is `doing` or `waiting` and neither the plan row (`updated` in `plans.json`, else the file date) nor the last deploy changed for 3 days. Set `updated` on a row when you change it.
- `dholera-sites-*` Vercel projects (the second site repo, made when swan-engine hit 25 projects) count as company websites, like `swan-engine-*`.
