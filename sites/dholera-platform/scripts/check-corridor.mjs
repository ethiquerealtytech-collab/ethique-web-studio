/**
 * Fails the build if place statuses, sources, or the sample layout drift.
 * The airport must not be marked open. Expressway, fab, and airport ids
 * are the ones DSIRGYAN shows, and they must stay on that surface.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.join(here, "..");
const repoRoot = path.join(appRoot, "../..");
const corridorPath = path.join(repoRoot, "studio/content/corridor-places.json");
const geoPath = path.join(appRoot, "public/geo/places.geojson");
const plotsPath = path.join(appRoot, "public/plots/layout.geojson");

const STATUSES = new Set(["open", "building", "target", "planned", "reported"]);
const PLOT_STATUSES = new Set(["available", "booked", "sold"]);
const TAGS = {
  open: "Open",
  building: "Under construction",
  target: "Target",
  planned: "Planned",
  reported: "Reported",
};

const errors = [];
const fail = (message) => errors.push(message);

function walkStrings(value, visit) {
  if (typeof value === "string") visit(value);
  else if (Array.isArray(value)) value.forEach((item) => walkStrings(item, visit));
  else if (value && typeof value === "object") Object.values(value).forEach((item) => walkStrings(item, visit));
}

function readJson(file) {
  return JSON.parse(readFileSync(file, "utf8"));
}

const corridor = readJson(corridorPath);
const geo = readJson(geoPath);
const plots = readJson(plotsPath);

walkStrings(corridor, (text) => {
  if (text.includes("\u2014") || text.includes("\u2013")) {
    fail(`Em dash or en dash in corridor-places.json: ${text.slice(0, 80)}`);
  }
});
walkStrings(plots, (text) => {
  if (text.includes("\u2014") || text.includes("\u2013")) {
    fail(`Em dash or en dash in layout.geojson: ${text.slice(0, 80)}`);
  }
});

if (!corridor.revision) fail("Missing revision");
for (const [status, tag] of Object.entries(TAGS)) {
  if (corridor.statusTags?.[status] !== tag) {
    fail(`statusTags.${status} must be "${tag}" so DSIRGYAN cannot invent a different English tag`);
  }
}

const ids = new Set();
for (const place of corridor.places ?? []) {
  if (ids.has(place.id)) fail(`Duplicate place id ${place.id}`);
  ids.add(place.id);
  if (!STATUSES.has(place.status)) fail(`${place.id} has unknown status ${place.status}`);
  if (!place.sourceUrl?.startsWith("https://")) fail(`${place.id} needs an https sourceUrl`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(place.asOf ?? "")) fail(`${place.id} needs asOf as YYYY-MM-DD`);
  for (const field of ["name", "diagram", "note", "line"]) {
    if (!place[field]?.en || !place[field]?.hi) fail(`${place.id} needs ${field}.en and ${field}.hi`);
  }
  if (!place.sourceTitle) fail(`${place.id} needs sourceTitle`);
  if (!Array.isArray(place.center) || place.center.length !== 2) fail(`${place.id} needs center [lng, lat]`);
  if (place.id === "airport" && place.status !== "target") {
    fail("Airport status must stay target until a public notice says regular flights have started");
  }
}

const featureIds = new Set((geo.features ?? []).map((feature) => feature.properties?.id ?? feature.id));
for (const id of ids) {
  if (!featureIds.has(id)) fail(`places.geojson is missing ${id}`);
}
for (const id of featureIds) {
  if (!ids.has(id)) fail(`places.geojson has extra feature ${id}`);
}

for (const place of corridor.places) {
  const feature = geo.features.find((item) => (item.properties?.id ?? item.id) === place.id);
  const centre = featureCentre(feature);
  const [lng, lat] = place.center;
  const drift = Math.hypot(centre[0] - lng, centre[1] - lat);
  if (drift > 0.02) {
    fail(`${place.id} centre is ${drift.toFixed(4)} degrees from its geometry`);
  }
}

const order = corridor.dsirgyanOrder ?? [];
if (order.join(",") !== "expressway,tata-fab,airport") {
  fail("dsirgyanOrder must stay expressway, tata-fab, airport unless both sites change together");
}
for (const id of order) {
  const place = corridor.places.find((item) => item.id === id);
  if (!place) fail(`dsirgyanOrder names missing place ${id}`);
  else if (!place.surfaces?.includes("dsirgyan")) fail(`${id} is in dsirgyanOrder but not on the dsirgyan surface`);
}
const expressway = corridor.places.find((place) => place.id === "expressway");
if (expressway?.status !== "open") fail("Expressway status must be open while the DICDL Spotlight source stands");
const fab = corridor.places.find((place) => place.id === "tata-fab");
if (fab?.status !== "building") fail("Tata fab status must be building, not open, while it is not producing chips");

if (plots.sample !== true) fail("Shipped layout.geojson must stay sample:true until a real layout replaces it");
if (!/sample/i.test(plots.warning ?? "")) fail("Sample layout needs a warning that it is not real");
const plotIds = new Set();
for (const feature of plots.features ?? []) {
  const props = feature.properties ?? {};
  if (plotIds.has(props.id)) fail(`Duplicate plot id ${props.id}`);
  plotIds.add(props.id);
  if (!String(props.id).startsWith("SAMPLE-")) fail(`${props.id} in the shipped sample must start with SAMPLE-`);
  if (props.sample !== true) fail(`${props.id} must be marked sample`);
  if (!PLOT_STATUSES.has(props.status)) fail(`${props.id} has bad plot status`);
  if (typeof props.sizeSqYd !== "number") fail(`${props.id} needs sizeSqYd`);
  if (props.priceInr != null && typeof props.priceInr !== "number") fail(`${props.id} priceInr must be a number or omitted`);
  if (feature.geometry?.type !== "Polygon") fail(`${props.id} must be a Polygon`);
}
if (plotIds.size < 8) fail("Sample layout needs a small grid of plots");

if (errors.length) {
  console.error("corridor check failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`corridor check ok (${corridor.revision}, ${ids.size} places, ${plotIds.size} sample plots)`);

function featureCentre(feature) {
  const geometry = feature.geometry;
  const points = [];
  collect(geometry.coordinates, points);
  const n = points.length || 1;
  return [points.reduce((sum, point) => sum + point[0], 0) / n, points.reduce((sum, point) => sum + point[1], 0) / n];
}

function collect(node, points) {
  if (typeof node?.[0] === "number") points.push(node);
  else if (Array.isArray(node)) node.forEach((child) => collect(child, points));
}
