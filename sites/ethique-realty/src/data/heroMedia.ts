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
 * Two stills films from Dholera photos. Ground (expressway, canal, industry)
 * plays first, then the civic film (building, hall, water works).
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
    src: "/hero/dholera-civic.mp4",
    poster: "/hero/dholera-civic-poster.jpg",
    durationMs: 25000,
  },
];
