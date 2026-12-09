# Ethique Web Studio

Separate repo for **Ethique / Dholera landing sites**: shared studio (themes, instructions, designs) + site apps.

GitHub: https://github.com/ethiquerealtytech-collab/ethique-web-studio

## Layout

```text
brand/                 Logos & brand assets
studio/
  themes/              Color / type tokens per brand
  instructions/        How we build & deploy
  designs/             Per-site briefs & notes
sites/
  ethique-realty/      Next.js site (first live site)
  dholera-platform/    Dholera Atlas prototype (not deployed)
```

## Ethique Realty

```bash
cd sites/ethique-realty
npm install
npm run dev
```

Live: https://ethique-realty.vercel.app

`sites/dholera-sir-gyan` moved to `swan-engine/gaia-sites/dsirgyan`.

## Dholera Atlas (prototype)

Not deployed. Working name. Hindi and English.

```bash
cd sites/dholera-platform
npm install
npm run dev
```

Open `/` and `/map` (Hindi: `/hi` and `/hi/map`).

The map is MapLibre with OpenFreeMap tiles. Place statuses, sources, and dates live in `studio/content/corridor-places.json`. DSIRGYAN reads that same file (copy it to `swan-engine/gaia-sites/dsirgyan/src/content/corridor-places.json` when a status changes). Rules: `studio/content/CORRIDOR-PLACES.md`.

Sample plots are invented and labelled as such. Replace `sites/dholera-platform/public/plots/layout.geojson` to load a real layout. See `sites/dholera-platform/public/plots/README.md`.

WhatsApp uses one number in `sites/dholera-platform/src/data/copy.ts`. It is the Ethique number until the owner confirms it.

## New site

Follow `studio/instructions/new-site-checklist.md`.
