# Dholera Atlas (working title)

Static site. No build step, no API key.

Run: `python3 -m http.server 8765` in this folder, then open http://localhost:8765

- `data.js`: every fact, source link, place and planned line. Change `AS_OF` after re-checking.
- Map: MapLibre GL with OpenFreeMap tiles (OpenStreetMap data). Needs internet.
- Planned lines are schematic. Town points are approximate. SIR boundary is not drawn.
- Several sources are private sites. Replace with official sources before public launch.

## Handoff (12 December 2026)

- Static site. No build step. `story.js` holds the background, backers, timeline, extra projects, concerns and photos.
- This is separate from `sites/dholera-platform` (branch `feature/dholera-platform`), which is not changed.
- Vercel: new project from this repo, Root Directory `sites/dholera-atlas`, Framework "Other", no build command.
- Open: licensed photos for expressway, airport, Tata fab, ABCD building and solar park (see `images/README.txt`).
- Open: confirm the data centre park, DHL warehouse and early dates from official sources (now from private sites).
- Open: current status of the Gujarat High Court land case was not checked.
