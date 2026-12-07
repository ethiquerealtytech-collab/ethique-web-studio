"use client";

import { useEffect, useRef } from "react";
import { Application, Graphics } from "pixi.js";
import { GRID_COLS, GRID_ROWS, markerStatusFill, markers, tiles, type TileKind } from "@/data/game";
import { places } from "@/data/places";

const TILE_COLOR: Record<TileKind, number> = {
  land: 0xefeadf,
  road: 0x2b3a46,
  water: 0xbcd6df,
  "zone-plan": 0xe6e0d0,
  "zone-industry": 0xf3dcae,
  "zone-airport": 0xdfe6ea,
};

const RULE = 0xd6d0c2;
const INK = 0x13202b;

type Props = {
  selectedId: string | null;
  onSelect: (placeId: string) => void;
  ariaLabel: string;
};

/**
 * Draws the walk map with PixiJS. Pixi owns only the canvas.
 * Text and the place list stay in HTML, so they can be read, translated, and tabbed to.
 */
export function GameMap({ selectedId, onSelect, ariaLabel }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<Application | null>(null);
  const selectedRef = useRef<string | null>(selectedId);
  const onSelectRef = useRef(onSelect);

  // Keep the latest callback and selection without rebuilding the canvas.
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    selectedRef.current = selectedId;
    redraw();
  }, [selectedId]);

  function redraw() {
    const app = appRef.current;
    if (!app || !app.renderer) return;

    const selected = selectedRef.current;
    const stage = app.stage;
    stage.removeChildren().forEach((child) => child.destroy({ children: true }));

    const width = app.screen.width;
    const height = app.screen.height;
    const tile = Math.floor(Math.min(width / GRID_COLS, height / GRID_ROWS));
    const offsetX = Math.floor((width - tile * GRID_COLS) / 2);
    const offsetY = Math.floor((height - tile * GRID_ROWS) / 2);

    const base = new Graphics();
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        base
          .rect(offsetX + col * tile, offsetY + row * tile, tile, tile)
          .fill(TILE_COLOR[tiles[row][col]])
          .stroke({ width: 1, color: RULE, alpha: 0.7 });
      }
    }
    stage.addChild(base);

    for (const marker of markers) {
      const place = places.find((p) => p.id === marker.placeId);
      if (!place) continue;
      const cx = offsetX + marker.col * tile + tile / 2;
      const cy = offsetY + marker.row * tile + tile / 2;
      const radius = Math.max(6, tile * 0.32);
      const isSelected = selected === marker.placeId;

      const dot = new Graphics();
      dot
        .circle(cx, cy, radius)
        .fill(markerStatusFill(place.status))
        .stroke({ width: isSelected ? 4 : 2, color: INK });
      if (place.status === "planned") {
        dot.circle(cx, cy, radius * 0.45).fill(INK);
      }
      dot.eventMode = "static";
      dot.cursor = "pointer";
      dot.on("pointertap", () => onSelectRef.current(marker.placeId));
      stage.addChild(dot);
    }

    const frame = new Graphics()
      .rect(offsetX, offsetY, tile * GRID_COLS, tile * GRID_ROWS)
      .stroke({ width: 2, color: INK });
    stage.addChild(frame);
  }

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    const app = new Application();

    (async () => {
      await app.init({
        resizeTo: host,
        background: 0xf4f1ea,
        antialias: true,
        autoDensity: true,
        resolution: window.devicePixelRatio || 1,
      });
      if (cancelled) {
        app.destroy({ removeView: true }, { children: true, texture: true });
        return;
      }
      app.canvas.style.position = "absolute";
      app.canvas.style.inset = "0";
      app.canvas.setAttribute("role", "img");
      app.canvas.setAttribute("aria-label", ariaLabel);
      host.appendChild(app.canvas);
      appRef.current = app;
      redraw();
    })();

    // Redraw on size change. Pixi resizes the canvas, we redraw the grid to fit.
    const observer = new ResizeObserver(() => redraw());
    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      const current = appRef.current;
      appRef.current = null;
      if (current && current.renderer) {
        current.destroy({ removeView: true }, { children: true, texture: true });
      }
    };
    // Pixi is created once per mount. Label changes do not need a new canvas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative aspect-[18/10] w-full overflow-hidden rounded-md border border-rule bg-paper"
      style={{ touchAction: "manipulation" }}
    />
  );
}
