# Ethique Realty SEO go-live

Genuine SEO only: clear pages, real schema, hreflang, sitemap. No keyword stuffing.

## Shipped in code

- Titles and descriptions for EN + HI (primary) and GU + MR
- Canonical + hreflang (`en-IN`, `hi-IN`, `gu-IN`, `mr-IN`, `x-default`)
- Open Graph + Twitter cards + `/og-default.jpg`
- `sitemap.xml` and `robots.txt` (experiment blocked)
- JSON-LD: RealEstateAgent, WebSite, WebPage, Service, FAQPage, BreadcrumbList
- FAQ section with honest answers (EN, HI, GU, MR)
- Language switcher: EN + HI primary; GU + MR quieter but linked
- Footer NAP + internal links
- Descriptive image alt text
- Reveal/stagger keep copy visible for crawlers until motion starts
- Web app manifest + icons (forest/gold E monogram across favicon, Apple, Android, maskable)
- Security headers (nosniff, referrer, permissions)
- Corridor story pages (`/stories/[slug]`) with Article schema + sitemap entries

## After domain points to this deploy

1. Google Search Console: add `https://ethiquerealty.com`, verify DNS or HTML tag, submit sitemap `https://ethiquerealty.com/sitemap.xml`.
2. Bing Webmaster Tools: same sitemap.
3. Confirm `/`, `/hi`, `/gu`, `/mr` return 200, `/experiment` is `noindex`.
4. Test rich results: [Google Rich Results Test](https://search.google.com/test/rich-results) on home + `/hi` (spot-check `/gu` or `/mr`).
5. Test social preview: Facebook Sharing Debugger / LinkedIn Post Inspector with `/og-default.jpg`.
6. Optional: add Google Analytics 4 or Plausible only with a real measurement ID (do not invent one in code).
7. Optional: Search Console HTML verification meta when you have the token. Put it in `src/lib/site.ts` / root metadata `verification.google`.

## Do not do

- Fake reviews, fake local citations, doorway pages
- Hidden keyword blocks
- Buying links
- Auto-generated thin city pages

## Content next (when ready)

- One honest blog or guide page on Dholera paperwork / site-visit checklist
- Real office address in schema only when you have a verifiable address
- Google Business Profile if you have a physical location you can prove
