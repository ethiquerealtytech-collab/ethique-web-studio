"use client";

import { ElementType, ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Professional staggered entrances. Subtle rhythm differences only. */
export type StaggerVariant = "rise" | "fade" | "slide" | "soft-scale";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  itemSelector?: string;
  from?: "start" | "center" | "edges" | "end";
  variant?: StaggerVariant;
};

const CLEAR = "filter,transform,x,y,scale";

export function StaggerReveal({
  children,
  className = "",
  as: Tag = "div",
  itemSelector = "[data-stagger-item]",
  from = "start",
  variant = "rise",
}: Props) {
  const rootRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const items = root.querySelectorAll(itemSelector);
      if (!items.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(items, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: "none",
          clearProps: CLEAR,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: root,
          start: "top 84%",
          toggleActions: "play none none none" as const,
          once: true,
        };

        // immediateRender: false keeps copy readable for crawlers until scroll.
        if (variant === "fade") {
          gsap.fromTo(
            items,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.7,
              ease: "power2.out",
              stagger: { each: 0.08, from },
              immediateRender: false,
              scrollTrigger: trigger,
              onComplete: () => gsap.set(items, { clearProps: CLEAR }),
            },
          );
          return;
        }

        if (variant === "slide") {
          gsap.fromTo(
            items,
            {
              autoAlpha: 0,
              x: (i: number) => (i % 2 === 0 ? -20 : 20),
            },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.8,
              ease: "power2.out",
              stagger: { each: 0.09, from },
              immediateRender: false,
              scrollTrigger: trigger,
              onComplete: () => gsap.set(items, { clearProps: CLEAR }),
            },
          );
          return;
        }

        if (variant === "soft-scale") {
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 18, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              ease: "power2.out",
              stagger: { each: 0.1, from },
              immediateRender: false,
              scrollTrigger: trigger,
              onComplete: () => gsap.set(items, { clearProps: CLEAR }),
            },
          );
          return;
        }

        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: { each: 0.07, from },
            immediateRender: false,
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [itemSelector, from, variant] },
  );

  return (
    <Tag ref={rootRef} className={className}>
      {children}
    </Tag>
  );
}
