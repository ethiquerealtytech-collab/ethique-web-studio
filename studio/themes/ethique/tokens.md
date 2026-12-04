# Ethique Realty - theme tokens

| Token | Hex | Use |
|-------|-----|-----|
| cream | `#F3EBE0` | Page background (warm parchment) |
| beige | `#E6D9C4` | Soft bands / panels |
| cream-deep | `#DCCEBA` | Deeper beige bands |
| ink | `#0B2319` | Body text on cream |
| forest | `#0F3326` | Hero / dark sections |
| forest-mid | `#164433` | Form fields on dark |
| gold | `#B8924A` | Secondary accent / logo kinship |
| gold-soft | `#D4B16C` | Hover gold |
| cognac | `#6B4A2F` | Warm walnut accent - marks, CTAs, spines (pairs with beige; not red) |
| cognac-soft | `#8A6545` | Hover / soft bronze |

## Type

- Display: Cormorant Garamond
- Body: Manrope
- Mono / labels: IBM Plex Mono

## Craft (inspired by Ananda Kalapatha site - not a clone)

Take craft from `~/Desktop/ananda-website`, keep Ethique colours and type:

- Sharp CTAs: border-radius 0, min height ~48px, clear pad-x
- Hero: full-bleed photo plane; brand first; quiet supporting line; CTA group
- Header: transparent over hero, then solid cream/forest bar with light blur after scroll
- Side gutters: `clamp(1.25rem, 4vw, 3.25rem)` feel (map to px-5 / md:px-8+)
- UI labels: tracked uppercase (Manrope/mono), not Ananda’s Montserrat
- Motion: short reveal / stagger; respect prefers-reduced-motion

## Mood

Royal land counsel - forest green with cognac and warm beige. Gold stays as kinship to the logo; cognac carries the royalty signal. Do not drift to purple/generic AI looks. Do **not** adopt Ananda musgo / terracotta / olive / Rische.
