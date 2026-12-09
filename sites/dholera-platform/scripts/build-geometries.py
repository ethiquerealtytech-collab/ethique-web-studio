#!/usr/bin/env python3
"""Rebuild simplified place shapes and the sample plot grid.

Reads planning layers already in this repo (ethique-realty experiment GeoJSON)
and writes:

  public/geo/places.geojson
  public/plots/layout.geojson

Place facts (status, source, date, copy) are NOT generated here.
Those live in studio/content/corridor-places.json. After a rebuild, check
that each feature id still matches that file, and that printed centres
are still the centres recorded there.

Geometry notes
- Coordinates in the source files are CRS84 (longitude, latitude).
- Shapes are simplified. They are planning extracts, not a fresh survey.
- The expressway and the rail guide are centrelines. The rail guide is
  drawn about 1.8 km beside the expressway so the two lines can be told
  apart. Public reports say the approved line uses a narrow strip next
  to the road. This is not a surveyed track.
- Tata polygons are planning plots 255 and 238 (part 2) in TP 2A.
  Their area matches the 66.166 hectare SEZ notification. Edges are approximate.
- Sample plots are invented. They sit west of the Activation Area so they
  are not drawn on top of those planning plots.
"""

from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SRC = ROOT / "sites/ethique-realty/public/experiment/maps/geojson"
OUT_PLACES = Path(__file__).resolve().parents[1] / "public/geo/places.geojson"
OUT_PLOTS = Path(__file__).resolve().parents[1] / "public/plots/layout.geojson"


def load(name: str) -> dict:
    with (SRC / name).open() as handle:
        return json.load(handle)


def dist_point_seg(point, start, end) -> float:
    px, py = point
    x1, y1 = start
    x2, y2 = end
    dx, dy = x2 - x1, y2 - y1
    if dx == 0 and dy == 0:
        return math.hypot(px - x1, py - y1)
    t = max(0.0, min(1.0, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))


def rdp(points: list[list[float]], epsilon: float) -> list[list[float]]:
    if len(points) < 3:
        return points
    end = len(points) - 1
    worst_i = 0
    worst_d = -1.0
    for i in range(1, end):
        d = dist_point_seg(points[i], points[0], points[end])
        if d > worst_d:
            worst_d = d
            worst_i = i
    if worst_d > epsilon:
        left = rdp(points[: worst_i + 1], epsilon)
        right = rdp(points[worst_i:], epsilon)
        return left[:-1] + right
    return [points[0], points[end]]


def close_ring(ring: list[list[float]]) -> list[list[float]]:
    if not ring:
        return ring
    if ring[0] != ring[-1]:
        ring = ring + [ring[0]]
    return ring


def simplify_ring(ring: list[list[float]], epsilon: float) -> list[list[float]]:
    opened = ring[:-1] if len(ring) > 1 and ring[0] == ring[-1] else ring
    xy = [[p[0], p[1]] for p in opened]
    if len(xy) < 4:
        return close_ring(xy)
    simple = rdp(xy, epsilon)
    if len(simple) < 4:
        return []
    return close_ring(simple)


def iter_polygons(geometry: dict):
    gtype = geometry["type"]
    coords = geometry["coordinates"]
    if gtype == "Polygon":
        yield coords
    elif gtype == "MultiPolygon":
        yield from coords
    elif gtype == "LineString" and coords and coords[0][:2] == coords[-1][:2]:
        yield [coords]
    elif gtype == "MultiLineString":
        for line in coords:
            if line and line[0][:2] == line[-1][:2]:
                yield [line]


def simplify_polygons(features: list[dict], epsilon: float) -> list[list[list[list[float]]]]:
    polygons = []
    for feature in features:
        for polygon in iter_polygons(feature["geometry"]):
            rings = []
            for index, ring in enumerate(polygon):
                # Keep the outer ring. Drop holes: they are small at this zoom.
                if index > 0:
                    continue
                simple = simplify_ring(ring, epsilon)
                if len(simple) >= 4:
                    rings.append(simple)
            if rings:
                polygons.append(rings)
    return polygons


def ring_points(polygons: list) -> list[list[float]]:
    points = []
    for polygon in polygons:
        points.extend(polygon[0][:-1])
    return points


def centroid(points: list[list[float]]) -> list[float]:
    n = len(points)
    return [sum(p[0] for p in points) / n, sum(p[1] for p in points) / n]


def centerline(points: list[list[float]], bins: int = 48) -> list[list[float]]:
    """Mean of vertices in bins along the long axis. Good enough for a thin corridor."""
    mx = sum(p[0] for p in points) / len(points)
    my = sum(p[1] for p in points) / len(points)
    sxx = sum((p[0] - mx) ** 2 for p in points)
    syy = sum((p[1] - my) ** 2 for p in points)
    sxy = sum((p[0] - mx) * (p[1] - my) for p in points)
    # Principal direction.
    angle = 0.5 * math.atan2(2 * sxy, sxx - syy)
    ux, uy = math.cos(angle), math.sin(angle)
    projections = [((p[0] - mx) * ux + (p[1] - my) * uy, p) for p in points]
    lo = min(item[0] for item in projections)
    hi = max(item[0] for item in projections)
    span = hi - lo or 1
    buckets: list[list[list[float]]] = [[] for _ in range(bins)]
    for value, point in projections:
        index = min(bins - 1, int((value - lo) / span * bins))
        buckets[index].append(point)
    line = []
    for bucket in buckets:
        if len(bucket) < 2:
            continue
        line.append(centroid(bucket))
    return rdp(line, 0.002)


def offset_line(line: list[list[float]], meters: float) -> list[list[float]]:
    shifted = []
    for index, (x, y) in enumerate(line):
        if index == 0:
            dx, dy = line[1][0] - x, line[1][1] - y
        elif index == len(line) - 1:
            dx, dy = x - line[index - 1][0], y - line[index - 1][1]
        else:
            dx = line[index + 1][0] - line[index - 1][0]
            dy = line[index + 1][1] - line[index - 1][1]
        px, py = -dy, dx
        norm = math.hypot(px, py) or 1
        lon_m = 111320 * math.cos(math.radians(y))
        lat_m = 111320
        shifted.append(
            [
                round(x + (px / norm) * meters / lon_m, 6),
                round(y + (py / norm) * meters / lat_m, 6),
            ]
        )
    return shifted


def feature(fid: str, geometry: dict, extra: dict | None = None) -> dict:
    return {
        "type": "Feature",
        "id": fid,
        "properties": {"id": fid, **(extra or {})},
        "geometry": geometry,
    }


def as_multipolygon(polygons: list) -> dict:
    cleaned = []
    for polygon in polygons:
        cleaned.append([[[round(x, 6), round(y, 6)] for x, y in ring] for ring in polygon])
    if len(cleaned) == 1:
        return {"type": "Polygon", "coordinates": cleaned[0]}
    return {"type": "MultiPolygon", "coordinates": cleaned}


def as_line(line: list[list[float]]) -> dict:
    return {"type": "LineString", "coordinates": [[round(x, 6), round(y, 6)] for x, y in line]}


def point(lng: float, lat: float) -> dict:
    return {"type": "Point", "coordinates": [round(lng, 6), round(lat, 6)]}


def build_places() -> dict:
    dsir = simplify_polygons(load("dsir-footprint.geojson")["features"], 0.004)
    activation = simplify_polygons(load("activation-area-footprint.geojson")["features"], 0.0008)
    airport = simplify_polygons(load("proposed-dholera-airport-boundary.geojson")["features"], 0.0006)
    express_poly = simplify_polygons(load("proposed-ahmedbad-dholera-expressway.geojson")["features"], 0.0015)
    allotted = load("land-allotted.geojson")["features"]
    tata_features = [
        feature
        for feature in allotted
        if feature["properties"].get("FP_NO") in {"255", "238(P2)"}
        and feature["properties"].get("TP_NO") == "TP 2A"
    ]
    tata = simplify_polygons(tata_features, 0.0002)
    express_line = centerline(ring_points(express_poly), bins=42)
    # 1.8 km, not the real 30 m reserve. A 30 m offset sits on top of the
    # road at corridor zoom, so the guide is drawn apart from it on purpose.
    rail = offset_line(express_line, 1800)

    features = [
        feature("dsir", as_multipolygon(dsir), {"approximate": True}),
        feature("activation", as_multipolygon(activation), {"approximate": True}),
        feature("expressway", as_line(express_line), {"approximate": True}),
        feature("airport", as_multipolygon(airport), {"approximate": True}),
        feature("tata-fab", as_multipolygon(tata), {"approximate": True}),
        feature("rail", as_line(rail), {"approximate": True}),
        feature("bhimnath", point(71.922077, 22.239498), {"approximate": True}),
        feature("bhavnagar-port", point(72.229113, 21.758310), {"approximate": True}),
    ]
    print("centres")
    for item in features:
        geom = item["geometry"]
        if geom["type"] == "Point":
            centre = geom["coordinates"]
        elif geom["type"] == "LineString":
            centre = centroid(geom["coordinates"])
        elif geom["type"] == "Polygon":
            centre = centroid(geom["coordinates"][0][:-1])
        else:
            pts = []
            for polygon in geom["coordinates"]:
                pts.extend(polygon[0][:-1])
            centre = centroid(pts)
        print(f"  {item['id']}: [{centre[0]:.6f}, {centre[1]:.6f}]  points={count_coords(geom)}")
    tata_ha = sum(
        feature["properties"].get("Area_ha") or 0
        for feature in tata_features
    )
    print(f"tata features {len(tata_features)} area_ha {tata_ha:.5f}")
    return {"type": "FeatureCollection", "name": "Dholera corridor places", "features": features}


def count_coords(geometry: dict) -> int:
    count = 0

    def walk(node):
        nonlocal count
        if node and isinstance(node[0], (int, float)):
            count += 1
        else:
            for child in node:
                walk(child)

    walk(geometry["coordinates"])
    return count


def metres_to_deg(lng: float, lat: float, east_m: float, north_m: float) -> list[float]:
    return [
        round(lng + east_m / (111320 * math.cos(math.radians(lat))), 6),
        round(lat + north_m / 111320, 6),
    ]


def build_sample() -> dict:
    # West of the Activation Area (which starts near longitude 72.175).
    origin_lng, origin_lat = 72.1565, 22.1865
    cols, rows = 4, 3
    width_m, depth_m = 12.0, 18.0  # 216 m2, about 258 sq yd
    gap_m = 7.0
    statuses = ["available", "available", "booked", "sold"]
    # Optional prices on some plots only. Sample figures, not offers.
    prices = {
        "SAMPLE-01": 980000,
        "SAMPLE-02": 1125000,
        "SAMPLE-05": None,
        "SAMPLE-06": 1400000,
    }
    features = []
    number = 1
    for row in range(rows):
        for col in range(cols):
            plot_id = f"SAMPLE-{number:02d}"
            x0 = col * (width_m + gap_m)
            y0 = row * (depth_m + gap_m)
            ring = [
                metres_to_deg(origin_lng, origin_lat, x0, y0),
                metres_to_deg(origin_lng, origin_lat, x0 + width_m, y0),
                metres_to_deg(origin_lng, origin_lat, x0 + width_m, y0 + depth_m),
                metres_to_deg(origin_lng, origin_lat, x0, y0 + depth_m),
                metres_to_deg(origin_lng, origin_lat, x0, y0),
            ]
            status = statuses[(number - 1) % len(statuses)]
            props = {
                "id": plot_id,
                "project": "SAMPLE layout",
                "status": status,
                "sizeSqYd": 258,
                "sample": True,
            }
            if plot_id in prices and prices[plot_id] is not None:
                props["priceInr"] = prices[plot_id]
            features.append(
                {
                    "type": "Feature",
                    "id": plot_id,
                    "properties": props,
                    "geometry": {"type": "Polygon", "coordinates": [ring]},
                }
            )
            number += 1
    return {
        "type": "FeatureCollection",
        "sample": True,
        "title": "SAMPLE layout",
        "warning": "SAMPLE layout. Not a real project. Not for sale. These polygons are invented for the demo.",
        "howToReplace": "See public/plots/README.md. Set sample to false only for a real surveyed layout.",
        "features": features,
    }


def main() -> None:
    places = build_places()
    plots = build_sample()
    OUT_PLACES.parent.mkdir(parents=True, exist_ok=True)
    OUT_PLOTS.parent.mkdir(parents=True, exist_ok=True)
    OUT_PLACES.write_text(json.dumps(places, ensure_ascii=False, indent=2) + "\n")
    OUT_PLOTS.write_text(json.dumps(plots, ensure_ascii=False, indent=2) + "\n")
    print(f"wrote {OUT_PLACES} ({OUT_PLACES.stat().st_size} bytes)")
    print(f"wrote {OUT_PLOTS} ({OUT_PLOTS.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
