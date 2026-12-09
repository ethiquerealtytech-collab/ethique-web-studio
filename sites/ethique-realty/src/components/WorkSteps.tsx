"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Item = { title: string; copy: string };

/** Consulting, then Development, then Marketing. Marks stand in until logo files arrive. */
export function WorkSteps({ items }: { items: Item[] }) {
  const rootRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add(
        {
          reduce: "(prefers-reduced-motion: reduce)",
          ok: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const steps = root.querySelectorAll<HTMLElement>("[data-work]");
          if (context.conditions?.reduce) {
            gsap.set(steps, { autoAlpha: 1, y: 0 });
            return;
          }
          gsap.set(steps, { autoAlpha: 0, y: 18 });
          gsap.to(steps, {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              once: true,
            },
          });
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <ul ref={rootRef} className="mt-14 grid gap-8 md:grid-cols-3">
      {items.map((item, index) => (
        <li key={item.title} data-work className="border-t border-forest/15 pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cognac">
            {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-3 font-display text-3xl text-forest">{item.title}</p>
          <p className="mt-3 text-sm leading-relaxed text-forest/75">{item.copy}</p>
        </li>
      ))}
    </ul>
  );
}
