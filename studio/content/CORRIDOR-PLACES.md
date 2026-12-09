# Corridor place status (one source)

`corridor-places.json` in this folder is the only list of place statuses for:

- Dholera Atlas (`sites/dholera-platform`)
- DSIRGYAN (`swan-engine/gaia-sites/dsirgyan`)

Do not type a status into a component, a second TypeScript array, or a marketing line. If a status changes, change this JSON, then copy the same file to:

`swan-engine/gaia-sites/dsirgyan/src/content/corridor-places.json`

DSIRGYAN reads `statusTags`, `dsirgyanOrder`, and each place's `status`, `name.en`, `line.en`, `asOf`, `sourceTitle`, and `sourceUrl`. Atlas reads the full record, including Hindi and the map centre.

This run could read `swan-engine` through GitHub but could not clone or push it (the git credential for this workspace is limited to ethique-web-studio). Until that copy lands, replace `gaia-sites/dsirgyan/src/content/status.ts` with a module that imports `./corridor-places.json` and maps `dsirgyanOrder` through `statusTags`. Do not type the tags again. Keep `key`, `label`, `tag`, `line`, `lastChecked`, and `sourceNote` so the connectivity page still renders, and add `sourceUrl` on the link.

```ts
import corridor from "./corridor-places.json";

const byId = new Map(corridor.places.map((place) => [place.id, place]));

export const statusItems = corridor.dsirgyanOrder.map((id) => {
  const place = byId.get(id);
  if (!place) throw new Error(`Missing DSIRGYAN place ${id}`);
  return {
    key: place.id,
    label: place.name.en,
    tag: corridor.statusTags[place.status],
    line: place.line.en,
    lastChecked: place.asOf,
    sourceNote: place.sourceTitle,
    sourceUrl: place.sourceUrl,
  };
});

export const statusLastChecked = statusItems.reduce(
  (latest, item) => (item.lastChecked > latest ? item.lastChecked : latest),
  "",
);
```

## Status ids

| id | DSIRGYAN tag (`statusTags`) | Meaning |
|----|-----------------------------|---------|
| `open` | Open | In use, from a public source |
| `building` | Under construction | Work is reported, not finished |
| `target` | Target | A dated aim. Not open. The airport stays here until a public notice says regular flights have started. |
| `planned` | Planned | Approved or on the plan. Not a running service. |
| `reported` | Reported | A press report only. Not confirmed here. |

The English tag strings live in `statusTags` so the two sites cannot invent different English tags. Atlas may add Hindi, and it may lengthen a label (the airport label says "not open") as long as the id stays the same.

## Rules

- Every place needs `sourceUrl` (https), `sourceTitle`, and `asOf` (`YYYY-MM-DD`).
- `approximate: true` means the shape or dot is not a fresh survey. Say so in the note.
- `caution` is required when the thing is not built, or when a green "open" would be misread (the airport, the fab, the rail guide, the SIR boundary).
- Do not draw a line you cannot source. The semi-high-speed rail is a guide offset from the expressway. The Bhimnath freight track is not drawn.
- Do not set the airport to `open` without a new public notice of regular flights. `scripts/check-corridor.mjs` in the Atlas app refuses that.
- No em dash or en dash in this file.

## Geometry

Shapes are built by `sites/dholera-platform/scripts/build-geometries.py` into `public/geo/places.geojson`. Centres in this JSON must stay close to those shapes. The check script compares them.

Sample plots are not places. They live in `sites/dholera-platform/public/plots/layout.geojson`. See `public/plots/README.md`.
