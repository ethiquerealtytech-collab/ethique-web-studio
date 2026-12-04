# Anti-clone rules (Swan + studio agents)

**Problem:** New sites were coming out visually/structurally too close to reference websites.

**Rule:** Reference URLs are for *jobs of the page* and *public facts* only — never for layout, section order, component patterns, palette, type, or copy.

## Hard bans
1. **No layout cloning** — do not mirror section stack of greentechdholera, dholeragyan, dholeragujaratplots, or any competitor (hero → overview → highlights → price → amenities → floor plans → map → gallery is a clone smell).
2. **No copy paste / paraphrase-adjacent** — rewrite every sentence in the brand voice from `studio/content/*` + site brief.
3. **No shared chrome** — same eyebrow+gold-rule+numbered-05 process+trust-strip pattern across every Dholera site is clone drift. Each brand needs its own signature.
4. **No card grids / amenity icon rows** borrowed from listing sites unless the brief is literally that product UI.
5. **No price/SKU blocks** from another project's page.

## Required originality process (every new site)
1. Read brief + `studio/themes/<slug>/tokens.md` + `studio/content/dholera-facts.md`.
2. Write a **one-page design divergence note** in `studio/designs/<slug>/brief.md`:
   - What reference was looked at (URL)
   - What we took (facts / user job only)
   - What we explicitly will NOT reuse (layout, type, colour, section names)
   - This site's **signature** (one memorable layout or type idea)
3. Pick a layout concept that fails the swap test: if you swap the logo and it still looks like the reference, redesign.
4. Build from tokens — no “default Dholera landing” template reuse without a listed divergence.
5. Self-check before deploy: screenshot vs reference; list 5 differences an outsider would notice.

## Where this lives
| File | Role |
|------|------|
| `studio/instructions/anti-clone.md` | **This file — primary rule** |
| `studio/instructions/landing-page.md` | Landing craft (points here) |
| `studio/instructions/new-site-checklist.md` | Gate before scaffold |
| `studio/process/site-divergence.md` | Short process checklist |
| `studio/designs/<slug>/brief.md` | Per-brand divergence note |
| `studio/content/dholera-facts.md` | Shared facts only |

Swan Engine agents must load anti-clone + site brief before generating any page.
