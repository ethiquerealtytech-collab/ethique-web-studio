# Site domain mapping

App: `sites/ethique-realty`  
Vercel (Gaia): https://ethique-realty-seven.vercel.app

## Domains

| Domain | Role | Mapping |
|--------|------|---------|
| `ethiquerealty.com` | **Primary** | Serves this site. Canonical host for SEO and links. |
| `www.ethiquerealty.com` | Redirect | Permanent redirect to `https://ethiquerealty.com` (app `next.config` + Vercel). |
| `ethiquerealty.in` | Redirect | Permanent redirect to `https://ethiquerealty.com` (keep path/query when possible). |
| `www.ethiquerealty.in` | Redirect | Permanent redirect to `https://ethiquerealty.com`. |

## Rules

- Use `https://ethiquerealty.com` in canonical URLs, sitemap, JSON-LD, and marketing copy.
- Do not treat `.in` or `www` as a second indexed site. They only redirect to apex `.com`.
- When adding DNS or Vercel domain config, point these names at this project; keep redirects to apex `.com`.
- Keep root `DOMAINS.md` (Ethique inventory) and this file in sync when mapping changes.
- Locale paths (`/`, `/hi`, `/gu`, `/mr`) live on the primary host only. Details in `SEO.md`.
