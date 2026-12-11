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
      srcMobile?: string;
      srcWebm?: string;
      poster: string;
      /** Safety advance if ended never fires */
      durationMs: number;
    };

/**
 * One aerial film of Dholera: the ABCD building, then works around it.
 * Desktop, mobile, and WebM are compressed cuts of the same clip. It loops.
 */
export const heroMediaSlides: HeroMediaSlide[] = [
  {
    type: "video",
    src: "/hero/dholera-hero.mp4",
    srcMobile: "/hero/dholera-hero-mobile.mp4",
    srcWebm: "/hero/dholera-hero.webm",
    poster: "/hero/dholera-hero-poster.jpg",
    durationMs: 26000,
  },
];
