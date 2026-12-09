# Design brief: dholera-platform (working name: Dholera Atlas)

Status: prototype on branch `feature/dholera-platform`. The name is a working title. It needs owner sign-off and a name search before launch.

## Kind and job
- Kind: service (people are hired to explain and sell land). Site kind: other.
- Conversion job (five words): **Book a free site visit.**
- Primary CTA: "Book a free site visit" (WhatsApp). Secondary: "See the places" (anchor).
- Audience: first-time land buyers and SIR researchers, mostly in India, mostly on phones. Hindi and English.

## Reference looked at
- Public Dholera sites (for facts and page jobs only): map atlases, plot listing sites, and the Ethique site in this repo.
- What we took: the job of the page (explain the region, then book a visit). Facts from `studio/content/dholera-facts.md`.
- What we will NOT reuse: section stack (hero, overview, highlights, price, amenities, floor plans, gallery). No price lists, no plot SKUs, no amenity icon rows, no eyebrow + gold rule chrome, no numbered process.

## Signature (the one idea to remember)
**A route line with stops.** Places around the corridor sit on one line. Tap a stop to read a short note. Every stop shows its status, so nobody mistakes a plan for a finished road.

## Status rule (trust)
Every place carries one status id from `studio/content/corridor-places.json`. Atlas and DSIRGYAN both read that file. Do not keep a second list.

- **open**: in use, from a public source. The expressway is open. The airport is not.
- **building**: work is reported and not finished.
- **target**: a dated aim. Not open. The airport stays here until a public notice says regular flights have started.
- **planned**: approved or on the plan. Not a running service.
- **reported**: a press report only.

Each place needs a source URL, a source title, and an as-of date. If the shape is not a fresh survey, mark it approximate and say so. Anything not built gets a caution line on the map panel. No picture of a future city.

## Swap test
If you swap the logo and the page still looks like an Ethique page, redesign. Ethique uses forest and cream, serif headings, and photo heroes. This site uses paper, ink, tidal, saffron, a sans face, and a diagram hero with no stock photos.

## Self-check (5 visible differences vs Ethique)
1. Diagram hero, not a photo hero.
2. Sans-serif type, not serif display.
3. Route-line list of places, not a photo filmstrip.
4. A sourced status on every place (open, under construction, target, planned), shared with DSIRGYAN.
5. Palette: paper, ink, tidal, saffron (no forest or gold).

## Copy rules
- Simple words, short sentences, no em dashes, no designer jargon.
- Every fact is from `dholera-facts.md`, or is marked as a plan.
- No invented prices, reviews, or RERA numbers.

## Open items before launch
- Brand name search and sign-off.
- Contact number and WhatsApp route confirmed by the owner. The prototype uses the Ethique number and flags it in code.
- Domain not chosen. No DNS change.
- No photos used yet. Real corridor photos come later, with licence checks.
