"use client";

import Image from "next/image";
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

          // Opacity + y only. Filter blur painted a giant soft logo bloom across the hero.
          gsap.set(items, { autoAlpha: 0, y: 22 });

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              gsap.set(items, { clearProps: "transform" });
            },
          });

          tl.to(".hero-enter-logo", {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
          })
            .to(
              ".hero-enter-line",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
              },
              "-=0.5",
            );
        },
      );

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      className="site-gutter relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end pb-20 pt-28 md:pb-24"
    >
      <div className="max-w-xl">
        <h1 className="sr-only">{t.h1}</h1>
        <div className="hero-enter hero-enter-logo relative mb-8 h-28 w-72 md:h-36 md:w-[28rem]">
          <Image
            src="/logo-hero.png"
            alt={t.logoAlt}
            fill
            sizes="448px"
            className="object-contain object-left"
            priority
          />
        </div>
        <p className="hero-enter hero-enter-line max-w-md font-sans text-base leading-relaxed text-cream/90 md:text-lg">
          {t.heroLine}
        </p>
      </div>
    </div>
  );
}
