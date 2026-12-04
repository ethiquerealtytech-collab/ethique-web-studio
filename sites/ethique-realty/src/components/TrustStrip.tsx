"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const items = [
  { label: "Location", value: "DSIR, Gujarat" },
  { label: "Site visits", value: "Personally guided" },
  { label: "Promise", value: "Verified papers" },
  { label: "Reply", value: "Within 24 hours" },
];

/** Single assurance seal ribbon: not a 4-cell trust grid */
export function TrustStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const parts = root.querySelectorAll("[data-seal]");

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(parts, { autoAlpha: 1, x: 0, scaleX: 1 });
      });
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Horizontal ribbon draw: scaleX from center, unlike any section rise
        gsap.set(parts, {
          autoAlpha: 0,
          scaleX: 0.2,
          transformOrigin: "left center",
        });
        gsap.to(parts, {
          autoAlpha: 1,
          scaleX: 1,
          duration: 0.75,
          ease: "power4.out",
          stagger: { each: 0.1, from: "start" },
          scrollTrigger: { trigger: root, start: "top 90%", once: true },
          onComplete: () =>
            gsap.set(parts, { clearProps: "transform,scaleX" }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="border-y border-cognac/15 bg-beige"
      aria-label="Assurance"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-5 px-5 py-6 md:px-8 md:py-7">
        <p
          data-seal
          className="font-display text-sm italic tracking-wide text-cognac md:text-base"
        >
          Counsel seal
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:gap-x-10">
          {items.map((item, i) => (
            <div
              key={item.label}
              data-seal
              className="flex items-center gap-6 md:gap-10"
            >
              {i > 0 && (
                <span
                  aria-hidden
                  className="hidden h-1.5 w-1.5 rotate-45 bg-cognac/70 sm:block"
                />
              )}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-forest/45">
                  {item.label}
                </p>
                <p className="mt-0.5 font-display text-lg text-forest md:text-xl">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
