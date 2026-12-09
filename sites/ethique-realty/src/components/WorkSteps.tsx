"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Item = { title: string; copy: string; logo?: boolean };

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
            gsap.set(steps, {
              autoAlpha: 1,
              scale: 1,
              clearProps: "position,top,left,right,transform",
            });
            return;
          }

          gsap.set(steps, {
            autoAlpha: 0,
            scale: 0.82,
            transformOrigin: "50% 50%",
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
          });

          const tl = gsap.timeline({ repeat: -1 });
          steps.forEach((step) => {
            tl.to(step, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.85,
              ease: "power2.out",
            }).to(
              step,
              { autoAlpha: 0, scale: 1.04, duration: 0.4, ease: "power2.in" },
              "+=2.4",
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
    <section className="bg-forest px-5 py-16 text-cream md:px-8 md:py-24">
      <div ref={rootRef} className="relative mx-auto min-h-64 max-w-2xl text-center">
        {items.map((item, index) => (
          <article key={item.title} data-work className="px-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
              {String(index + 1).padStart(2, "0")}
            </p>
            {item.logo ? (
              <div className="relative mx-auto mt-5 h-16 w-56 md:h-20 md:w-72">
                <Image
                  src="/logo-dark.png"
                  alt={item.title}
                  fill
                  sizes="288px"
                  className="object-contain"
                />
              </div>
            ) : (
              <p className="mt-4 font-display text-4xl text-cream md:text-5xl">{item.title}</p>
            )}
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-cream/75">
              {item.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
