/**
 * MapLibre's worker is a separate file. Next bundles the library and then
 * the relative worker URL 404s, so the map stays blank. Serve the worker
 * from /public instead.
 */
import { copyFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const from = path.join(appRoot, "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs");
const to = path.join(appRoot, "public/maplibre-gl-worker.mjs");
copyFileSync(from, to);
console.log("copied maplibre worker to public/maplibre-gl-worker.mjs");
