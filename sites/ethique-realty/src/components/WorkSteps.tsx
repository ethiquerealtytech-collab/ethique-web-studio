"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type Item = { title: string; copy: string; logo?: string };

/** Ethique Realty, then Consulting, Development, Marketing. One step on screen, then the next. */
export function WorkSteps({
  items,
  pauseLabel,
  playLabel,
}: {
  items: Item[];
  pauseLabel: string;
  playLabel: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [paused, setPaused] = useState(false);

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
            scale: 0.96,
            transformOrigin: "50% 50%",
          });

          const tl = gsap.timeline({ repeat: -1 });
          tlRef.current = tl;
          steps.forEach((step) => {
            tl.to(step, {
              autoAlpha: 1,
              scale: 1,
              duration: 0.85,
              ease: "power2.out",
            }).to(
              step,
              { autoAlpha: 0, scale: 1.02, duration: 0.45, ease: "power2.in" },
              "+=2.6",
            );
          });
        },
      );
    },
    { scope: rootRef },
  );

  const toggle = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.play();
      setPaused(false);
    } else {
      tl.pause();
      setPaused(true);
    }
  };

  return (
    <section className="section bg-forest text-cream">
      <div className="section-wrap">
      <div ref={rootRef} className="work-cycle relative mx-auto max-w-2xl text-center">
        {items.map((item, index) => (
          <article key={item.title} data-work className="px-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cognac-soft">
              {String(index + 1).padStart(2, "0")}
            </p>
            {item.logo ? (
              <div className="relative mx-auto mt-5 h-20 w-full max-w-xl">
                <Image
                  src={item.logo}
                  alt={item.title}
                  fill
                  sizes="576px"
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
      <div className="work-pause mt-8 text-center">
        <button type="button" className="btn-ghost" aria-pressed={paused} onClick={toggle}>
          {paused ? playLabel : pauseLabel}
        </button>
      </div>
      </div>
    </section>
  );
}
