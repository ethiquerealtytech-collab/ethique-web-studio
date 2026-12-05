# Site domain mapping

App: `sites/ethique-realty`  
Vercel (Gaia): https://ethique-realty-seven.vercel.app

## Domains

| Domain | Role | Mapping |
|--------|------|---------|
| `ethiquerealty.com` | **Primary** | Serves this site. Canonical host for SEO and links. |
| `ethiquerealty.in` | Redirect | Permanent redirect to `https://ethiquerealty.com` (keep path/query when possible). |

## Rules

- Use `https://ethiquerealty.com` in canonical URLs, sitemap, JSON-LD, and marketing copy.
- Do not treat `.in` as a second live site. It only redirects to `.com`.
- When adding DNS or Vercel domain config, point both names at this project; configure `.in` as redirect to `.com`.
- Keep root `DOMAINS.md` (Ethique inventory) and this file in sync when mapping changes.
