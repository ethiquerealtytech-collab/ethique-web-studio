"use client";

import { useEffect, useRef } from "react";
import type { GeoJSONSource, Map as MlMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { MAP_STYLE_URL, type CorridorPlace, type GeoCollection, type GeoFeature } from "@/data/corridor";

type Focus = { target: string; nonce: number };

type Props = {
  places: CorridorPlace[];
  placesGeo: GeoCollection;
  plots: GeoCollection;
  selectedPlaceId: string | null;
  selectedPlotId: string | null;
  focus: Focus | null;
  ariaLabel: string;
  onSelectPlace: (id: string) => void;
  onSelectPlot: (id: string) => void;
  onTileProblem: () => void;
};

const CORRIDOR_IDS = new Set(["dsir", "activation", "expressway", "airport", "tata-fab", "rail"]);
const FILL_ORDER = ["dsir", "activation", "airport", "tata-fab"];

const EMPTY = { type: "FeatureCollection" as const, features: [] as GeoFeature[] };

function coordsOf(node: unknown, into: number[][]) {
  if (Array.isArray(node) && typeof node[0] === "number") {
    into.push(node as number[]);
    return;
  }
  if (Array.isArray(node)) node.forEach((child) => coordsOf(child, into));
}

function boundsOf(features: GeoFeature[], paddingDeg = 0): [[number, number], [number, number]] | null {
  const points: number[][] = [];
  for (const feature of features) coordsOf(feature.geometry.coordinates, points);
  if (!points.length) return null;
  let minX = 180;
  let minY = 90;
  let maxX = -180;
  let maxY = -90;
  for (const [x, y] of points) {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  return [
    [minX - paddingDeg, minY - paddingDeg],
    [maxX + paddingDeg, maxY + paddingDeg],
  ];
}

function featureCentre(feature: GeoFeature): [number, number] {
  const points: number[][] = [];
  coordsOf(feature.geometry.coordinates, points);
  const n = points.length || 1;
  const lng = points.reduce((sum, point) => sum + point[0], 0) / n;
  const lat = points.reduce((sum, point) => sum + point[1], 0) / n;
  return [lng, lat];
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Real map. Text stays in HTML so it can be translated and read without the canvas.
 * Tiles: OpenFreeMap (OpenStreetMap), no API key.
 */
export function CorridorMap({
  places,
  placesGeo,
  plots,
  selectedPlaceId,
  selectedPlotId,
  focus,
  ariaLabel,
  onSelectPlace,
  onSelectPlot,
  onTileProblem,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const onPlaceRef = useRef(onSelectPlace);
  const onPlotRef = useRef(onSelectPlot);
  const onProblemRef = useRef(onTileProblem);
  const selectedPlaceRef = useRef(selectedPlaceId);
  const selectedPlotRef = useRef(selectedPlotId);

  useEffect(() => {
    onPlaceRef.current = onSelectPlace;
    onPlotRef.current = onSelectPlot;
    onProblemRef.current = onTileProblem;
    selectedPlaceRef.current = selectedPlaceId;
    selectedPlotRef.current = selectedPlotId;
  }, [onSelectPlace, onSelectPlot, onTileProblem, selectedPlaceId, selectedPlotId]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let map: MlMap | null = null;
    let loaded = false;

    const problemTimer = window.setTimeout(() => {
      if (!loaded) onProblemRef.current();
    }, 8000);

    (async () => {
      const maplibregl = await import("maplibre-gl");
      if (cancelled || !hostRef.current) return;
      // The bundled worker URL 404s under Next. This file is copied to public/ on predev and prebuild.
      maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");

      const byId = new Map(places.map((place) => [place.id, place]));
      const decorated = placesGeo.features.map((feature) => {
        const id = String(feature.properties.id ?? feature.id ?? "");
        const place = byId.get(id);
        return {
          ...feature,
          properties: {
            ...feature.properties,
            id,
            status: place?.status ?? "planned",
          },
        };
      });
      const fills = [...decorated]
        .filter((feature) => feature.geometry.type === "Polygon" || feature.geometry.type === "MultiPolygon")
        .sort((a, b) => FILL_ORDER.indexOf(String(a.properties.id)) - FILL_ORDER.indexOf(String(b.properties.id)));
      const lines = decorated.filter((feature) => feature.geometry.type === "LineString");
      const points = decorated.filter((feature) => feature.geometry.type === "Point");
      const plotDots = {
        type: "FeatureCollection" as const,
        features: plots.features.map((feature) => ({
          type: "Feature" as const,
          properties: feature.properties,
          geometry: { type: "Point" as const, coordinates: featureCentre(feature) },
        })),
      };

      map = new maplibregl.Map({
        container: hostRef.current,
        style: MAP_STYLE_URL,
        center: [72.22, 22.28],
        zoom: 9,
        attributionControl: false,
        cooperativeGestures: true,
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
      mapRef.current = map;

      map.on("error", () => {
        if (!loaded) onProblemRef.current();
      });

      map.on("load", () => {
        if (!map || cancelled) return;
        loaded = true;
        window.clearTimeout(problemTimer);

        map.addSource("place-fills", { type: "geojson", data: asCollection({ type: "FeatureCollection", features: fills }) });
        map.addSource("place-lines", { type: "geojson", data: asCollection({ type: "FeatureCollection", features: lines }) });
        map.addSource("place-points", { type: "geojson", data: asCollection({ type: "FeatureCollection", features: points }) });
        map.addSource("plots", { type: "geojson", data: asCollection(plots) });
        map.addSource("plot-dots", { type: "geojson", data: asCollection(plotDots) });
        map.addSource("highlight", { type: "geojson", data: asCollection(EMPTY) });

        map.addLayer({
          id: "place-fill",
          type: "fill",
          source: "place-fills",
          paint: {
            "fill-color": [
              "match",
              ["get", "status"],
              "open",
              "#1f4e63",
              "building",
              "#e0a030",
              "target",
              "#13202b",
              "planned",
              "#1f4e63",
              "#5b6770",
            ],
            "fill-opacity": ["match", ["get", "status"], "open", 0.25, "building", 0.45, "target", 0.2, "planned", 0.12, 0.15],
          },
        });
        map.addLayer({
          id: "place-outline",
          type: "line",
          source: "place-fills",
          paint: { "line-color": "#13202b", "line-width": 1.25, "line-opacity": 0.8 },
        });
        map.addLayer({
          id: "expressway-line",
          type: "line",
          source: "place-lines",
          filter: ["==", ["get", "id"], "expressway"],
          paint: { "line-color": "#1f4e63", "line-width": 4 },
        });
        map.addLayer({
          id: "rail-line",
          type: "line",
          source: "place-lines",
          filter: ["==", ["get", "id"], "rail"],
          paint: { "line-color": "#13202b", "line-width": 2.5, "line-dasharray": [1.4, 1.2] },
        });
        map.addLayer({
          id: "place-point",
          type: "circle",
          source: "place-points",
          paint: {
            "circle-radius": 7,
            "circle-color": [
              "match",
              ["get", "status"],
              "open",
              "#1f4e63",
              "building",
              "#e0a030",
              "target",
              "#f4f1ea",
              "#f4f1ea",
            ],
            "circle-stroke-color": "#13202b",
            "circle-stroke-width": 2,
          },
        });
        map.addLayer({
          id: "plot-fill",
          type: "fill",
          source: "plots",
          paint: {
            "fill-color": ["match", ["get", "status"], "available", "#1f4e63", "booked", "#e0a030", "sold", "#8a8478", "#1f4e63"],
            "fill-opacity": 0.72,
          },
        });
        map.addLayer({
          id: "plot-outline",
          type: "line",
          source: "plots",
          paint: { "line-color": "#13202b", "line-width": 1 },
        });
        map.addLayer({
          id: "plot-dot",
          type: "circle",
          source: "plot-dots",
          maxzoom: 15,
          paint: {
            "circle-radius": 5,
            "circle-color": ["match", ["get", "status"], "available", "#1f4e63", "booked", "#e0a030", "sold", "#8a8478", "#1f4e63"],
            "circle-stroke-color": "#f4f1ea",
            "circle-stroke-width": 1.5,
          },
        });
        map.addLayer({
          id: "highlight-line",
          type: "line",
          source: "highlight",
          paint: { "line-color": "#13202b", "line-width": 4 },
        });
        map.addLayer({
          id: "highlight-point",
          type: "circle",
          source: "highlight",
          filter: ["==", ["geometry-type"], "Point"],
          paint: { "circle-radius": 11, "circle-color": "#e0a030", "circle-stroke-color": "#13202b", "circle-stroke-width": 2 },
        });

        const interactive = ["place-fill", "expressway-line", "rail-line", "place-point", "plot-fill", "plot-dot"];
        for (const layer of interactive) {
          map.on("mouseenter", layer, () => {
            map!.getCanvas().style.cursor = "pointer";
          });
          map.on("mouseleave", layer, () => {
            map!.getCanvas().style.cursor = "";
          });
        }
        map.on("click", (event) => {
          const plotHit = map!.queryRenderedFeatures(event.point, { layers: ["plot-fill", "plot-dot"] });
          if (plotHit[0]?.properties?.id) {
            onPlotRef.current(String(plotHit[0].properties.id));
            return;
          }
          const placeHit = map!.queryRenderedFeatures(event.point, {
            layers: ["place-point", "expressway-line", "rail-line", "place-fill"],
          });
          if (placeHit[0]?.properties?.id) onPlaceRef.current(String(placeHit[0].properties.id));
        });

        const corridor = decorated.filter((feature) => CORRIDOR_IDS.has(String(feature.properties.id)));
        const box = boundsOf(corridor);
        if (box) map.fitBounds(box, { padding: 36, duration: 0 });
        paintSelection(map, selectedPlaceRef.current, selectedPlotRef.current, decorated, plots);
      });
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(problemTimer);
      mapRef.current = null;
      map?.remove();
    };
  }, [placesGeo, plots, places]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    paintSelection(map, selectedPlaceId, selectedPlotId, placesGeo.features, plots);
  }, [selectedPlaceId, selectedPlotId, placesGeo, plots]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focus || !map.isStyleLoaded()) return;
    const duration = prefersReducedMotion() ? 0 : 650;
    if (focus.target === "corridor") {
      const box = boundsOf(placesGeo.features.filter((feature) => CORRIDOR_IDS.has(String(feature.properties.id))));
      if (box) map.fitBounds(box, { padding: 36, duration });
      return;
    }
    if (focus.target === "sample") {
      const box = boundsOf(plots.features, 0.002);
      if (box) map.fitBounds(box, { padding: 72, maxZoom: 18, duration });
      return;
    }
    if (focus.target.startsWith("place:")) {
      const place = places.find((item) => item.id === focus.target.slice(6));
      if (!place) return;
      const wide = place.id === "expressway" || place.id === "rail" || place.id === "dsir";
      map.easeTo({ center: place.center, zoom: wide ? 10 : 12, duration });
      return;
    }
    if (focus.target.startsWith("plot:")) {
      const feature = plots.features.find((item) => item.properties.id === focus.target.slice(5));
      if (!feature) return;
      map.easeTo({ center: featureCentre(feature), zoom: 17, duration });
    }
  }, [focus, places, placesGeo, plots]);

  return (
    <div
      ref={hostRef}
      role="application"
      aria-label={ariaLabel}
      className="h-[min(70vh,720px)] min-h-[420px] w-full overflow-hidden rounded-md border border-rule bg-[#e7e2d6]"
    />
  );
}

function paintSelection(
  map: MlMap,
  placeId: string | null,
  plotId: string | null,
  placeFeatures: GeoFeature[],
  plots: GeoCollection,
) {
  const source = map.getSource("highlight") as GeoJSONSource | undefined;
  if (!source) return;
  if (plotId) {
    const feature = plots.features.find((item) => item.properties.id === plotId);
    source.setData(asCollection(feature ? { type: "FeatureCollection", features: [feature] } : EMPTY));
    return;
  }
  if (placeId) {
    const feature = placeFeatures.find((item) => String(item.properties.id ?? item.id) === placeId);
    source.setData(asCollection(feature ? { type: "FeatureCollection", features: [feature] } : EMPTY));
    return;
  }
  source.setData(asCollection(EMPTY));
}

function asCollection(data: unknown): GeoJSON.FeatureCollection {
  return data as GeoJSON.FeatureCollection;
}
