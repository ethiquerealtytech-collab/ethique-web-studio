# Ethique Realty SEO go-live

Genuine SEO only: clear pages, real schema, hreflang, sitemap. No keyword stuffing.

Canonical host: `https://ethiquerealty.com` (see `DOMAIN.md`).  
`ethiquerealty.in` and `www` variants permanently redirect to `.com`.

## Locales

| Path | Language | Role |
|------|----------|------|
| `/` | English (`en-IN`) | Primary |
| `/hi` | Hindi (`hi-IN`) | Primary |
| `/gu` | Gujarati (`gu-IN`) | Secondary (linked, quieter UI) |
| `/mr` | Marathi (`mr-IN`) | Secondary (linked, quieter UI) |

- Reciprocal hreflang on all four homes: region tags, bare language catch-alls (`en`, `hi`, `gu`, `mr`), and `x-default` → `/`.
- Corridor story notes under `/stories/[slug]` are English-only. No fake hreflang for missing translations.

## Shipped in code

- Titles and descriptions for EN + HI (primary) and GU + MR
- Canonical + hreflang (metadata via `metadataBase`; absolute URLs in sitemap)
- Open Graph + Twitter cards + `/og-default.jpg`
- `sitemap.xml` and `robots.txt` (`/experiment` disallowed; AI crawlers explicitly allowed for `/`, `/llms.txt`, `/llms-full.txt`)
- `/llms.txt` and `/llms-full.txt` for LLM agents
- Host redirects: `www.ethiquerealty.com`, `ethiquerealty.in`, `www.ethiquerealty.in` → `ethiquerealty.com`
- JSON-LD home: RealEstateAgent, WebSite, WebPage, Service, FAQPage, BreadcrumbList
- JSON-LD stories: WebPage + Article + BreadcrumbList (linked to org/website ids)
- FAQ answers in EN, HI, GU, MR
- Language switcher: EN + HI in header; GU + MR only in footer (still crawlable via links + hreflang)
- Footer NAP + internal links
- Descriptive image alt text
- Reveal/stagger hide in the browser until scroll play; copy stays in HTML for crawlers
- Web app manifest + icons (forest/gold signet seal with E + diamond cue)
- Security headers (frame options, nosniff, referrer, permissions)

## After domain points to this deploy

1. Google Search Console: add `https://ethiquerealty.com`, verify DNS or HTML tag, submit sitemap `https://ethiquerealty.com/sitemap.xml`.
2. Bing Webmaster Tools: same sitemap.
3. Confirm `/`, `/hi`, `/gu`, `/mr` return 200; `/experiment` is `noindex` and not in sitemap.
4. Confirm `.in` and `www` 301 to `.com` (same path when possible).
5. Test rich results: [Google Rich Results Test](https://search.google.com/test/rich-results) on home + `/hi` (spot-check `/gu` or `/mr` + one story).
6. Test social preview: Facebook Sharing Debugger / LinkedIn Post Inspector with `/og-default.jpg`.
7. Optional: add Google Analytics 4 or Plausible only with a real measurement ID (do not invent one in code).
8. Optional: Search Console HTML verification meta when you have the token. Put it in `src/lib/site.ts` / root metadata `verification.google`.

## Do not do

- Fake reviews, fake local citations, doorway pages
- Hidden keyword blocks
- Buying links
- Auto-generated thin city pages
- Inventing hreflang for pages that do not exist in that language
- Treating `.in` as a second indexed site

## Content next (when ready)

- One honest blog or guide page on Dholera paperwork / site-visit checklist
- Real office address in schema only when you have a verifiable address
- Google Business Profile if you have a physical location you can prove
- Translated corridor notes only when there is a real GU/MR edit, not machine dumps
