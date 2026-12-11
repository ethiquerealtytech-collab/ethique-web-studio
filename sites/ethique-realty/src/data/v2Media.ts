/**
 * Chapter times are measured on public/v2/dholera-civic-clean.mp4.
 * Do not round them: the pills seek to these exact seconds.
 */
export const civicChapters = [
  { clock: "00:00", label: "ABCD Building", at: 0 },
  { clock: "00:03", label: "Power Substation", at: 2.933 },
  { clock: "00:06", label: "Model Room", at: 5.833 },
  { clock: "00:09", label: "Auditorium", at: 8.733 },
  { clock: "00:12", label: "Water & STP", at: 11.633 },
  { clock: "00:17", label: "Construction Aerial", at: 17.433 },
] as const;

/** Zone names printed on the colour master plan. */
export const planZones = [
  "Dholera International Airport",
  "Ahmedabad-Dholera Expressway",
  "Solar Park",
  "Metro Rail Corridor",
  "Dedicated Freight",
  "Activation Area TP1 & TP2",
  "Industrial Zone",
  "Logistics Hub",
  "CBD",
  "Residential Zone",
] as const;
