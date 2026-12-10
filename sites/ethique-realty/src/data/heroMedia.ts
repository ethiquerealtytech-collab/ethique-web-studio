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
 * Hero film is the civic stills reel: the Dholera building, hall, and water works.
 */
export const heroMediaSlides: HeroMediaSlide[] = [
  {
    type: "video",
    src: "/hero/dholera-civic.mp4?v=still",
    poster: "/hero/dholera-civic-poster.jpg?v=still",
    durationMs: 25000,
  },
];
