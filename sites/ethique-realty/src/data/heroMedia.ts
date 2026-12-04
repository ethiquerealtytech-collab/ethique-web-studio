export type HeroMediaSlide =
  | {
      type: "image";
      src: string;
      /** Dwell time in ms before advancing */
      durationMs: number;
    }
  | {
      type: "video";
      src: string;
      poster: string;
    };

/**
 * Full-bleed hero sequence: place stills + Gujarat aerial clips.
 * Videos: Pexels (Vijay Kothare / Vikash Singh) — free license.
 */
export const heroMediaSlides: HeroMediaSlide[] = [
  {
    type: "image",
    src: "/hero-dholera.jpg",
    durationMs: 5600,
  },
  {
    type: "video",
    src: "/hero/gujarat-canal.mp4",
    poster: "/hero/gujarat-canal-poster.jpg",
  },
  {
    type: "image",
    src: "/place-expressway.jpg",
    durationMs: 5200,
  },
  {
    type: "image",
    src: "/place-airport.jpg",
    durationMs: 5200,
  },
  {
    type: "video",
    src: "/hero/kutch-road.mp4",
    poster: "/hero/kutch-road-poster.jpg",
  },
  {
    type: "image",
    src: "/place-industry.jpg",
    durationMs: 5200,
  },
  {
    type: "image",
    src: "/place-port.jpg",
    durationMs: 5200,
  },
  {
    type: "image",
    src: "/place-civic.jpg",
    durationMs: 5200,
  },
];
