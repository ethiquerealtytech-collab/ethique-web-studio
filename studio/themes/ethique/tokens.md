# Ethique Realty - theme tokens

| Token | Hex | Use |
|-------|-----|-----|
| cream | `#F1E8D8` | Page background (**Asian Paints L136 Pebble White**) |
| beige | `#E5D9C6` | Soft bands / panels |
| cream-deep | `#D9CCB8` | Deeper beige bands |
| ink | `#0B2319` | Body text on cream |
| forest | `#0F3326` | Hero / dark sections |
| forest-mid | `#164433` | Form fields on dark |
| gold | `#B8924A` | Secondary accent / logo kinship |
| gold-soft | `#D4B16C` | Hover gold |
| cognac | `#6B4A2F` | Warm walnut (secondary, frames) |
| cognac-soft | `#8A6545` | Soft bronze |
| mehroon-from | `#b31217` | Primary accent start |
| mehroon-to | `#e52d27` | Primary accent end |
| mehroon | `#c71f1f` | Solid mehroon text / marks |

## Page ground

Use **L136 / `#F1E8D8`** as the default light page beige (warm pebble white). Do not drift back to cooler greys.

## Mehroon (structure, not buttons)

```css
linear-gradient(to right, #b31217, #e52d27)
```

Use for soft section washes and occasional deep section grounds.  
**Do not** use mehroon on thin section dividers (those stay cognac hairlines) or primary CTAs. Buttons stay cognac. Floating WhatsApp uses the WhatsApp mark.

## Type

- Display: Cormorant Garamond
- Body: Manrope
- Mono / labels: IBM Plex Mono

## Mood

L136 warm ground + forest darks + mehroon action. Cognac for frames. Gold for logo kinship. Simple Indian English. No em dashes.
