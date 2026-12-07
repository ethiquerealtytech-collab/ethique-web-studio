import type { Status } from "./places";

/**
 * Dholera Walk: a schematic map, not a real survey.
 * Grid is 18 columns by 10 rows. Each cell is one simple tile.
 * Marker ids point to places in data/places.ts, so the text stays in one place.
 * Not to scale.
 */
export const GRID_COLS = 18;
export const GRID_ROWS = 10;

export type TileKind = "land" | "road" | "water" | "zone-plan" | "zone-industry" | "zone-airport";

/** Row by row, left to right. Kept short on purpose: this is a sketch of the corridor. */
export const tiles: TileKind[][] = [
  ["land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "zone-airport", "zone-airport", "zone-airport", "zone-airport", "land", "land"],
  ["land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "zone-airport", "zone-airport", "zone-airport", "zone-airport", "land", "land"],
  ["zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "land", "land", "land", "land", "land", "land", "land", "land", "land"],
  ["zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "land", "land", "land", "land", "land", "land", "land", "land", "land"],
  ["road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road", "road"],
  ["zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "land", "zone-industry", "zone-industry", "zone-industry", "land", "land", "land", "land", "land", "land", "land", "land"],
  ["zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "zone-plan", "land", "zone-industry", "zone-industry", "zone-industry", "land", "land", "land", "land", "land", "water", "water", "water"],
  ["land", "land", "land", "land", "land", "land", "land", "zone-industry", "zone-industry", "zone-industry", "land", "land", "land", "land", "water", "water", "water", "water"],
  ["land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "water", "water", "water", "water", "water"],
  ["land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "land", "water", "water", "water", "water", "water", "water"],
];

export type Marker = { placeId: string; col: number; row: number };

/** Where each place sits on the sketch. Ids match data/places.ts. */
export const markers: Marker[] = [
  { placeId: "master-plan", col: 3, row: 2 },
  { placeId: "expressway", col: 1, row: 4 },
  { placeId: "diamond-circle", col: 7, row: 4 },
  { placeId: "airport", col: 14, row: 0 },
  { placeId: "industry", col: 8, row: 6 },
  { placeId: "cargo-junction", col: 4, row: 7 },
  { placeId: "port", col: 13, row: 7 },
];

export const gameCopy = {
  en: {
    title: "Dholera Walk",
    lead: "A sketch of the corridor. Tap a marker, or pick a place from the list, to read its note.",
    notToScale: "Sketch, not to scale",
    listTitle: "Places on the walk",
    panelHint: "Pick a place to see its note.",
    back: "Back to the main site",
    legend: {
      planned: "Planned area",
      building: "Being built",
      verify: "Check on visit",
      road: "Expressway (sketch)",
    },
  },
  hi: {
    title: "धोलेरा वॉक",
    lead: "कॉरिडोर का एक स्केच। कोई निशान टैप करें, या सूची से जगह चुनें, और उसका नोट पढ़ें।",
    notToScale: "स्केच है, बिना पैमाने के",
    listTitle: "वॉक की जगहें",
    panelHint: "नोट देखने के लिए कोई जगह चुनें।",
    back: "मुख्य साइट पर वापस",
    legend: {
      planned: "योजना वाला क्षेत्र",
      building: "काम चल रहा है",
      verify: "जाकर जाँचें",
      road: "एक्सप्रेसवे (स्केच)",
    },
  },
} as const;

/** Pixi colour for each marker status. Matches studio/themes/dholera-platform/tokens.md. */
export function markerStatusFill(status: Status): number {
  switch (status) {
    case "planned":
      return 0xf4f1ea;
    case "building":
      return 0xe0a030;
    case "verify":
      return 0x1f4e63;
  }
}
