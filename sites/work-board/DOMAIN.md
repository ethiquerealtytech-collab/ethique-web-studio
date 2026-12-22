# Site domain mapping

App: `sites/work-board`

## Domains

No custom domain. Internal hosts only:

| Host | Role |
| --- | --- |
| `work-board-three-chi.vercel.app` | Current production alias for Vercel project `work-board` |
| `work-board-gaiadholerarealestate-7968.vercel.app` | Team alias on the same project |

Keep `noindex, nofollow`. Do not add this host to a public sitemap.

| `board.ethiquerealty.com` | Primary host (22 Dec 2026). Google sign-in through Supabase guards it, Vercel login does not. |

When a custom domain is assigned, update this file and root `DOMAINS.md` in the same change.
