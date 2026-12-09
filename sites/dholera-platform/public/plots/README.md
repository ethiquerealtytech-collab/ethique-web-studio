# Plot layout file

The map reads **one** file:

`public/plots/layout.geojson`

The file in git is a **SAMPLE**. The polygons are invented. They are not a survey, not a town planning scheme, and not for sale. The map says so on the layer and in the plot panel.

## Load a real layout

1. Export the layout as GeoJSON, WGS84 longitude then latitude (CRS84).
2. Replace `layout.geojson` with that file.
3. Set the collection field `"sample": false`. Until you do, the page keeps the sample warning. That is on purpose.
4. Run `npm run check` in `sites/dholera-platform`.

Do not drop the real file in beside the sample and hope both load. One file is the layout.

## Fields

Collection:

| Field | Required | Notes |
|-------|----------|--------|
| `type` | yes | `FeatureCollection` |
| `sample` | yes | `true` for the demo. `false` only for a real surveyed layout. |
| `title` | no | Shown as the project name fallback. |
| `warning` | no | Extra line under the sample banner. |

Each feature:

| Property | Required | Notes |
|----------|----------|--------|
| `id` | yes | Unique. Shown in the panel and in the WhatsApp message. Use a real plot id, not `SAMPLE-`, for a real layout. |
| `project` | yes | Layout or scheme name. |
| `status` | yes | `available`, `booked`, or `sold`. |
| `sizeSqYd` | yes | Number, square yards. |
| `priceInr` | no | Whole rupees. Omit when you will not publish a price. |
| `sample` | no | Feature-level flag. The collection flag is what turns the banner off. |

Geometry must be a `Polygon`. The first ring is the plot boundary.

## WhatsApp

The enquire button uses `WHATSAPP_NUMBER` in `src/data/copy.ts`. The message includes the plot id. It does not pick a new phone number.
