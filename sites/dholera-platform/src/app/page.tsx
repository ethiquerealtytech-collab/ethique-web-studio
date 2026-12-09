import { Home } from "@/components/Home";
import { loadCorridor, placesInListOrder } from "@/data/load-corridor";

export default function Page() {
  const places = placesInListOrder(loadCorridor().places);
  return <Home locale="en" places={places} />;
}
