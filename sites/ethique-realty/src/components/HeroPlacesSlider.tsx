"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { placeSlides } from "@/data/places";

gsap.registerPlugin(useGSAP);

const INTERVAL_MS = 5200;
const FADE_S = 1.35;

type Props = {
  locale?: "en" | "hi";
};

export function HeroPlacesSlider({ locale = "en" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const reduceMotion = useRef(false);
  const ready = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  const goTo = useCallback((next: number) => {
    const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[];
    if (!slides.length) return;

    const prev = indexRef.current;
    const target = ((next % slides.length) + slides.length) % slides.length;
    if (target === prev) return;

    indexRef.current = target;
    setIndex(target);

    if (reduceMotion.current) {
      slides.forEach((el, i) => {
        gsap.set(el, { autoAlpha: i === target ? 1 : 0, scale: 1 });
      });
      return;
    }

    gsap.to(slides[prev], {
      autoAlpha: 0,
      scale: 1.04,
      duration: FADE_S,
      ease: "power2.inOut",
      overwrite: "auto",
    });
    gsap.fromTo(
      slides[target],
      { autoAlpha: 0, scale: 1.08 },
      {
        autoAlpha: 1,
        scale: 1.14,
        duration: FADE_S,
        ease: "power2.inOut",
        overwrite: "auto",
      },
    );
  }, []);

  useGSAP(
    () => {
      const slides = slidesRef.current.filter(Boolean) as HTMLDivElement[];
      slides.forEach((el, i) => {
        gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, scale: 1.08 });
      });
      ready.current = true;

      if (!reduceMotion.current && slides[0]) {
        gsap.to(slides[0], {
          scale: 1.14,
          duration: INTERVAL_MS / 1000,
          ease: "none",
        });
      }
    },
    { scope: rootRef },
  );

  useEffect(() => {
    if (reduceMotion.current) return;
    const id = window.setInterval(() => {
      goTo(indexRef.current + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [goTo]);

  useEffect(() => {
    if (!ready.current || !labelRef.current) return;
    if (reduceMotion.current) {
      gsap.set(labelRef.current, { autoAlpha: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      labelRef.current,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", delay: 0.15 },
    );
  }, [index]);

  const current = placeSlides[index];
  const title = locale === "hi" ? current.titleHi : current.title;
  const cue = locale === "hi" ? current.cueHi : current.cue;

  return (
    <div ref={rootRef} className="absolute inset-0" aria-hidden>
      {placeSlides.map((place, i) => (
        <div
          key={place.title}
          ref={(el) => {
            slidesRef.current[i] = el;
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={place.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] px-5 pb-6 md:px-8 md:pb-8"
      >
        <div className="mx-auto flex max-w-6xl items-end justify-end">
          <div className="max-w-[14rem] text-right md:max-w-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/45">
              {cue}
            </p>
            <p className="mt-1 font-display text-lg leading-snug text-cream/70 md:text-xl">
              {title}
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[4.75rem] z-[2] px-5 md:top-[5.5rem] md:px-8">
        <div className="mx-auto flex max-w-6xl gap-1.5">
          {placeSlides.map((place, i) => (
            <span
              key={place.title}
              className={`h-px flex-1 transition-colors duration-500 ${
                i === index ? "bg-gold/70" : "bg-cream/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
