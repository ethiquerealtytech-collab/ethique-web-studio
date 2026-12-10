export type HeroMediaSlide =
  | {
      type: "image";
      src: string;
      /** Total time on screen before the next slide starts (ms). Keep 2-3s. */
      durationMs: number;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      /** Safety advance if ended never fires */
      durationMs: number;
    };

/**
 * Opens on a stills film cut from Dholera ground photos (expressway, civic
 * building, canal, industry). Later clips are licensed Gujarat aerials from
 * Pexels until a real Dholera shoot replaces them.
 */
export const heroMediaSlides: HeroMediaSlide[] = [
  {
    type: "video",
    src: "/hero/dholera-ground.mp4",
    poster: "/hero/dholera-ground-poster.jpg",
    durationMs: 30000,
  },
  {
    type: "video",
    src: "/hero/gujarat-canal.mp4",
    poster: "/hero/gujarat-canal-poster.jpg",
    durationMs: 14000,
  },
  {
    type: "image",
    src: "/place-expressway.jpg",
    durationMs: 2500,
  },
  {
    type: "video",
    src: "/hero/canal-bridge.mp4",
    poster: "/hero/canal-bridge-poster.jpg",
    durationMs: 16000,
  },
  {
    type: "image",
    src: "/place-airport.jpg",
    durationMs: 2500,
  },
  {
    type: "video",
    src: "/hero/salt-road.mp4",
    poster: "/hero/salt-road-poster.jpg",
    durationMs: 26000,
  },
  {
    type: "image",
    src: "/place-industry.jpg",
    durationMs: 2500,
  },
  {
    type: "video",
    src: "/hero/kutch-road.mp4",
    poster: "/hero/kutch-road-poster.jpg",
    durationMs: 20000,
  },
  {
    type: "image",
    src: "/place-port.jpg",
    durationMs: 2500,
  },
];
