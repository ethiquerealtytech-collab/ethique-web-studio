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
  "Total SIR area: 920 sq km",
  "TP development area: 422 sq km",
  "TP 1: about 51 sq km",
  "TP 2: about 102 sq km",
  "Activation Area: about 22.5 sq km (TP 2A and 4A)",
  "Airport near Navagam, about 20 km from Dholera",
] as const;
