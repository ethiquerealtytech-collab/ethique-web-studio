"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { getHomeCopy } from "@/data/homeCopy";
import type { Locale } from "@/lib/locale";

gsap.registerPlugin(useGSAP);

type Props = {
  locale?: Locale;
};

export function HeroBrand({ locale = "en" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = getHomeCopy(locale);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduceMotion } = context.conditions!;
          const items = gsap.utils.toArray<HTMLElement>(".hero-enter");

          if (reduceMotion) {
            gsap.set(items, { autoAlpha: 1, y: 0, clearProps: "transform" });
            return;
          }

          gsap.set(".hero-enter-line", { autoAlpha: 0, y: 18 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            onComplete: () => {
              gsap.set(items, { clearProps: "transform" });
            },
          });

          // The logo lives in the nav only (one logo per screen, Grok/Sunil 29 Dec 2026).
          tl.to(".hero-enter-line", { autoAlpha: 1, y: 0, duration: 0.95, delay: 0.2 });
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="section-wrap pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end pb-32 pt-28 xl:pb-24"
    >
      <div className="pointer-events-auto max-w-xl">
        <h1 className="sr-only">{t.h1}</h1>
        <p className="hero-enter hero-enter-line max-w-md font-sans text-base leading-relaxed text-cream/90 md:text-lg">
          {t.heroLine}
        </p>
      </div>
    </div>
  );
}
