import type { Metadata } from "next";
import { MapShell } from "@/components/MapShell";
import { loadCorridor, placesInListOrder } from "@/data/load-corridor";

export const metadata: Metadata = {
  title: "नक्शा",
  description: "धोलेरा की जगहें, हर एक की स्थिति, स्रोत और तारीख। नमूना प्लॉट बिक्री के लिए नहीं हैं।",
};

export default function Page() {
  const places = placesInListOrder(loadCorridor().places);
  return <MapShell locale="hi" places={places} />;
}
