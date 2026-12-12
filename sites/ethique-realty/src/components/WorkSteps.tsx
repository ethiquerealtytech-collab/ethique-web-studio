"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Item = { title: string; copy: string; logo?: string };

/**
 * Logo, then Consulting, Development, and Marketing.
 * They stay in normal flow so the section does not jump, and each one fades in after the last.
 */
export function WorkSteps({
  title,
  items,
}: {
  title: string;
  items: Item[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const steps = [...root.querySelectorAll<HTMLElement>("[data-work]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !document.documentElement.classList.contains("motion")) {
      steps.forEach((step) => step.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        steps.forEach((step, index) => {
          step.style.setProperty("--d", `${index * 420}ms`);
          step.classList.add("is-in");
        });
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, [items.length]);

  return (
    <section id="what-we-do" className="section bg-forest text-cream">
      <div className="section-wrap">
        <h2 className="section-title max-w-3xl">{title}</h2>
        <div
          ref={rootRef}
          className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {items.map((item, index) => (
            <article key={item.title} data-work className="work-step">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cognac-soft">
                {String(index + 1).padStart(2, "0")}
              </p>
              {item.logo ? (
                <div className="relative mt-4 h-16 w-full max-w-[14rem]">
                  <Image
                    src={item.logo}
                    alt={item.title}
                    fill
                    sizes="224px"
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                <p className="mt-4 font-display text-3xl text-cream">{item.title}</p>
              )}
              <p className="mt-4 text-[15px] leading-relaxed text-cream/75">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
