"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Props = {
  locale?: "en" | "hi";
};

const copy = {
  en: {
    logoAlt: "Ethique Realty - Your Ethical Partner",
    line: "Expressway, airport, civic works, and industry taking shape across DSIR — we walk what is live before you commit.",
    enquire: "Enquire now",
    whatsapp: "WhatsApp",
  },
  hi: {
    logoAlt: "Ethique Realty - आपका नैतिक साथी",
    line: "एक्सप्रेसवे, एयरपोर्ट, सिविक वर्क्स और इंडस्ट्री — DSIR में आकार ले रही है। कमिटमेंट से पहले हम वही दिखाते हैं जो ज़मीन पर लाइव है।",
    enquire: "अभी पूछें",
    whatsapp: "WhatsApp",
  },
};

export function HeroBrand({ locale = "en" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const t = copy[locale];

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
            gsap.set(".hero-enter", { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.set(".hero-enter", { autoAlpha: 0, y: 22 });
          gsap
            .timeline({ defaults: { ease: "power3.out" } })
            .to(".hero-enter-logo", { autoAlpha: 1, y: 0, duration: 0.9 })
            .to(
              ".hero-enter-line",
              { autoAlpha: 1, y: 0, duration: 0.75 },
              "-=0.45",
            )
            .to(
              ".hero-enter-cta",
              { autoAlpha: 1, y: 0, duration: 0.65 },
              "-=0.4",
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
      className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-28 pt-28 md:px-8 md:pb-32"
    >
      <div className="max-w-xl">
        <h1 className="sr-only">
          {locale === "hi"
            ? "Ethique Realty — धोलेरा स्मार्ट सिटी लैंड एडवाइज़री"
            : "Ethique Realty — land advisory for Dholera Smart City"}
        </h1>
        <div className="hero-enter hero-enter-logo relative mb-8 h-24 w-64 md:h-28 md:w-80">
          <Image
            src="/logo-dark.png"
            alt={t.logoAlt}
            fill
            className="object-contain object-left"
            priority
          />
        </div>
        <p className="hero-enter hero-enter-line max-w-md font-sans text-base leading-relaxed text-cream/85 md:text-lg">
          {t.line}
        </p>
        <div className="hero-enter hero-enter-cta mt-8 flex flex-wrap gap-3">
          <a
            href="#enquire"
            className="cursor-pointer bg-gold px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:bg-gold-soft"
          >
            {t.enquire}
          </a>
          <a
            href="https://wa.me/918595111222"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer border border-cream/40 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:border-gold hover:text-gold"
          >
            {t.whatsapp}
          </a>
        </div>
      </div>
    </div>
  );
}
