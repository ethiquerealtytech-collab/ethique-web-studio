# Work Board data

Checked 12 Dec 2026 against Vercel team `gaiadholerarealestate-7968` and the live hosts.

Internal job, in five words: spot drift and open the site.

## How to update

Edit `src/data/portfolio.json`. Set `updated` to the day you check. Do not copy status from an old deploy.

Fields on each project:

| Field | What to put |
| --- | --- |
| `phase` | `0` to `6`, or `null` when the phase was not confirmed. Internal, legacy, and separate rows stay `null` (the board shows n/a). |
| `vercelProject` | Vercel project name, or `null`. |
| `liveUrl` | Host that returned a real page. `null` when there is no live host. |
| `previewUrl` | Latest preview host, or `null`. |
| `prUrl` | Open pull request, or `null`. |
| `owner` | `Sunil`, `Vaibhav`, `bot`, or `null`. Do not guess. |
| `attention` | `dns`, `legacy`, `missing`, `check`, or `null`. |

`previewUrl` and `prUrl` stay empty until a pull request or preview deploy exists. The column already reads "None yet".

## Eight Vercel projects

1. `ethique-web-studio`: live, phase 5, `https://ethiquerealty.com`. Not `ethique-realty-seven`.
2. `swan-engine-1n7m`: live, phase 5, `https://dsirgyan.com`. Repo `swan-engine`.
3. `swan-engine-dholeraplotsforsale`: live, phase 5, `https://dholeraplotsforsale.com`.
4. `swan-engine-dholerainvestorsguide`: app is up on its `vercel.app` host. `dholerainvestorsguide.com` is not attached and returns `DEPLOYMENT_NOT_FOUND`. Phase left unset.
5. `dholera-funnels`: live, phase 6, `https://ethiquegroup.com`.
6. `sunil-work-tracker`: live internal app, owner Sunil, `https://sunil-work-tracker.vercel.app`.
7. `work-board`: live internal dashboard, `https://work-board-three-chi.vercel.app`.
8. `ethique-realty-seven`: legacy. Last deploy 6 Dec 2026. Do not point `ethiquerealty.com` here.

## Do not

- Do not mark Dholera Atlas as deployed. Sunil manages it separately. It is not one of the eight projects. The row exists so the next edit does not turn it into a live site.
- Do not point DSIR Gyan at `dholera-sir-gyan.vercel.app` or `dholerasirgyan.com`. The first returns `DEPLOYMENT_NOT_FOUND`. The second does not resolve. The live site is `https://dsirgyan.com`.
- Do not invent a phase number. Phase 5 and 6 on the rows above were set from the 12 Dec 2026 check.
- Do not invent an owner.

## robots.txt

`src/app/robots.ts` is the right route (`Disallow: /` for all listed agents). Keep `noindex, nofollow` on the layout.

Production `/robots.txt` was 404 on 12 Dec 2026 because Vercel project `work-board` has one production deployment: 1 Dec 2026, commit `ef8f581` (`Add Dholera SIR Gyan site with SEO baseline and session copy.`). That commit has no `robots.ts`. No later push to `main` created a new deployment for this project, including the 12 Dec commit that added the file. There is no `vercel.json` ignore rule in the repo. The project link is not picking up git pushes.

Merging a change updates the repo. `/robots.txt` on `work-board-three-chi.vercel.app` starts working after that Vercel project deploys again.

## Skills

This is an internal table, not a marketing page. Use the web interface guidelines for links, focus, the skip link, and `color-scheme: dark`. Do not restyle it with the landing-page taste skill.
