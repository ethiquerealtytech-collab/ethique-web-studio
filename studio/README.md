# Studio

Shared home for design, instructions, themes, content facts, and per-site specs.

New brand → add:
1. `themes/<slug>/`
2. `designs/<slug>/` (include anti-clone divergence note)
3. `../sites/<slug>/` (app)

## Must-read for agents
- `instructions/anti-clone.md` — do not copy reference sites
- `process/site-divergence.md` — pre-build checklist
- `content/dholera-facts.md` — shared Dholera location / market facts

## Ethique (first)
- Theme: `themes/ethique/`
- Design: `designs/ethique-realty/`
- App: `../sites/ethique-realty/`

## Dholera Atlas (prototype, working name)
- Theme: `themes/dholera-platform/`
- Design: `designs/dholera-platform/` (paper and ink, route list, real map, sample plots)
- App: `../sites/dholera-platform/` (branch `feature/dholera-platform`, not deployed)
- Place statuses: `content/corridor-places.json` (one file, also read by DSIRGYAN). See `content/CORRIDOR-PLACES.md`.
- Run: `cd sites/dholera-platform && npm install && npm run dev`. Map: `/map` and `/hi/map`.
- Sample plots: `sites/dholera-platform/public/plots/layout.geojson`. Not for sale. How to load a real layout: `public/plots/README.md`.
- WhatsApp number: `sites/dholera-platform/src/data/copy.ts` (`WHATSAPP_NUMBER`). Still the Ethique number, waiting on the owner. Do not invent another.
