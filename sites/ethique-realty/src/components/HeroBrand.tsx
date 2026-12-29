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
          tl.to(".hero-enter-line", { autoAlpha: 1, y: 0, duration: 0.9, delay: 0.2, stagger: 0.12 });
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
      <div className="pointer-events-auto max-w-2xl">
        <p className="hero-enter hero-enter-line font-mono text-[11px] uppercase tracking-[0.16em] text-cream/80 md:text-xs">
          {t.heroKicker}
        </p>
        <h1 className="hero-enter hero-enter-line mt-4 max-w-2xl font-display text-4xl leading-[1.08] text-cream md:text-6xl">
          <span className="sr-only">Ethique Realty: </span>
          {t.heroTitle}
        </h1>
        <p className="hero-enter hero-enter-line mt-5 max-w-xl font-sans text-base leading-relaxed text-cream/90 md:text-lg">
          {t.heroLine}
        </p>
      </div>
    </div>
  );
}
