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
            rootRef.current
              ?.querySelector(".hero-enter-cta")
              ?.classList.add("hero-cta-ready");
            return;
          }

          // Opacity + y only. Filter blur painted a giant soft logo bloom across the hero.
          // The button is one tween. A second tween on the arrow fought the CSS hover and stepped.
          gsap.set(".hero-enter-logo, .hero-enter-line", { autoAlpha: 0, y: 18 });
          gsap.set(".hero-enter-cta", { autoAlpha: 0, y: 10 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            onComplete: () => {
              gsap.set(items, { clearProps: "transform" });
              rootRef.current
                ?.querySelector(".hero-enter-cta")
                ?.classList.add("hero-cta-ready");
            },
          });

          tl.to(".hero-enter-logo", {
            autoAlpha: 1,
            y: 0,
            duration: 1.05,
          })
            .to(
              ".hero-enter-line",
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.95,
              },
              "-=0.62",
            )
            .to(
              ".hero-enter-cta",
              {
                autoAlpha: 1,
                y: 0,
                duration: 1.05,
                ease: "power2.out",
              },
              "-=0.55",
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
      className="section-wrap pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-end pb-32 pt-28 xl:pb-24"
    >
      <div className="pointer-events-auto max-w-xl">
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
        <a href="#enquire" className="hero-enter hero-enter-cta btn-cta hero-cta mt-7">
          <span>{t.enquire}</span>
          <span className="hero-cta-arrow" aria-hidden>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}
