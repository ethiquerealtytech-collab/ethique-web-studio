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
 * One stills film from Dholera ground photos: expressway, civic building,
 * canal, and industry. It loops. Real shoot footage can replace this file.
 */
export const heroMediaSlides: HeroMediaSlide[] = [
  {
    type: "video",
    src: "/hero/dholera-ground.mp4",
    poster: "/hero/dholera-ground-poster.jpg",
    durationMs: 30000,
  },
];
