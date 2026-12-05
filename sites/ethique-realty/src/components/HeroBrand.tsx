"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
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

          if (reduceMotion) {
            gsap.set(".hero-enter", {
              autoAlpha: 1,
              y: 0,
              filter: "none",
            });
            return;
          }

          gsap.set(".hero-enter", {
            autoAlpha: 0,
            y: 28,
            filter: "blur(10px)",
          });

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.to(".hero-enter-logo", {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.1,
          })
            .to(
              ".hero-enter-line",
              {
                autoAlpha: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.95,
              },
              "-=0.55",
            )
            .to(
              ".hero-enter-cta",
              {
                autoAlpha: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.8,
              },
              "-=0.5",
            )
            .add(() => {
              gsap.set(".hero-enter", { clearProps: "filter" });
            });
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
        <div className="hero-enter hero-enter-logo relative mb-8 h-24 w-64 md:h-28 md:w-80">
          <Image
            src="/logo-dark.png"
            alt={t.logoAlt}
            fill
            className="object-contain object-left"
            priority
          />
        </div>
        <p className="hero-enter hero-enter-line max-w-md font-sans text-base leading-relaxed text-cream/90 md:text-lg">
          {t.heroLine}
        </p>
        <div className="hero-enter hero-enter-cta mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn-cta cursor-pointer">
            {t.enquire}
          </a>
          <a
            href="https://wa.me/918595111222"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost cursor-pointer gap-2"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
