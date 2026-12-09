import corridorFile from "../../../../studio/content/corridor-places.json";
import type { CorridorFile, CorridorPlace } from "./corridor";

/**
 * studio/content/corridor-places.json is the only status list.
 * DSIRGYAN reads the same JSON. Server only: do not import this from a client component.
 */
export function loadCorridor(): CorridorFile {
  const data = corridorFile as CorridorFile;
  if (!data.revision || !Array.isArray(data.places) || data.places.length === 0) {
    throw new Error("corridor-places.json has no revision or places.");
  }
  return data;
}

export function placesInListOrder(places: CorridorPlace[]): CorridorPlace[] {
  return [...places].sort((a, b) => a.listOrder - b.listOrder);
}

export function placesOnRoute(places: CorridorPlace[]): CorridorPlace[] {
  return places
    .filter((place) => place.routeOrder != null)
    .sort((a, b) => (a.routeOrder ?? 0) - (b.routeOrder ?? 0));
}
