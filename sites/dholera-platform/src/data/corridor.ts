export const PLACE_STATUSES = ["open", "building", "target", "planned", "reported"] as const;
export type PlaceStatus = (typeof PLACE_STATUSES)[number];

export const PLOT_STATUSES = ["available", "booked", "sold"] as const;
export type PlotStatus = (typeof PLOT_STATUSES)[number];

export type Localized = { en: string; hi: string };

export type CorridorPlace = {
  id: string;
  status: PlaceStatus;
  name: Localized;
  diagram: Localized;
  note: Localized;
  line: Localized;
  caution: Localized | null;
  asOf: string;
  sourceUrl: string;
  sourceTitle: string;
  approximate: boolean;
  surfaces: string[];
  listOrder: number;
  routeOrder: number | null;
  center: [number, number];
};

export type CorridorFile = {
  revision: string;
  statusTags: Record<PlaceStatus, string>;
  dsirgyanOrder: string[];
  places: CorridorPlace[];
};

export type PlotProps = {
  id: string;
  project: string;
  status: PlotStatus;
  sizeSqYd: number;
  priceInr?: number;
  sample?: boolean;
};

export type GeoFeature = {
  type: "Feature";
  id?: string;
  properties: Record<string, unknown>;
  geometry: {
    type: string;
    coordinates: unknown;
  };
};

export type GeoCollection = {
  type: "FeatureCollection";
  sample?: boolean;
  title?: string;
  warning?: string;
  features: GeoFeature[];
};

/** OpenFreeMap positron. No key. Map data is OpenStreetMap. */
export const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
