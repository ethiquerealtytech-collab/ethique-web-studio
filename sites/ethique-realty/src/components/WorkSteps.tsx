"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Item = { title: string; copy: string };

/** Ethique Realty, then Consulting, Development, Marketing. One step on screen, then the next. */
export function WorkSteps({ items }: { items: Item[] }) {
  const rootRef = useRef<HTMLDivElement>(null);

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
          const steps = gsap.utils.toArray<HTMLElement>("[data-work]");
          if (context.conditions?.reduce) {
            gsap.set(steps, { autoAlpha: 1, y: 0, clearProps: "position,top,left,right" });
            return;
          }

          gsap.set(steps, {
            autoAlpha: 0,
            y: 16,
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
          });

          const tl = gsap.timeline({ repeat: -1 });
          steps.forEach((step) => {
            tl.to(step, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }).to(
              step,
              { autoAlpha: 0, y: -10, duration: 0.45, ease: "power2.in" },
              "+=2.5",
            );
          });

          const pause = () => tl.pause();
          const play = () => tl.play();
          root.addEventListener("pointerenter", pause);
          root.addEventListener("pointerleave", play);
          root.addEventListener("focusin", pause);
          root.addEventListener("focusout", play);

          return () => {
            root.removeEventListener("pointerenter", pause);
            root.removeEventListener("pointerleave", play);
            root.removeEventListener("focusin", pause);
            root.removeEventListener("focusout", play);
          };
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="relative mt-14 min-h-64 max-w-xl">
      {items.map((item, index) => (
        <article key={item.title} data-work className="border-t border-forest/15 pt-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cognac">
            {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-3 font-display text-4xl text-forest md:text-5xl">{item.title}</p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-forest/75">{item.copy}</p>
        </article>
      ))}
    </div>
  );
}
