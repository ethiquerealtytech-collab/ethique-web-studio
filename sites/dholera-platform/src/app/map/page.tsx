import type { Metadata } from "next";
import { MapShell } from "@/components/MapShell";
import { loadCorridor, placesInListOrder } from "@/data/load-corridor";

export const metadata: Metadata = {
  title: "Map",
  description: "Places around Dholera with a status, a source, and a date. Sample plots are not for sale.",
};

export default function Page() {
  const places = placesInListOrder(loadCorridor().places);
  return <MapShell locale="en" places={places} />;
}
