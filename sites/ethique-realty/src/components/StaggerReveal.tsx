"use client";

import { ElementType, ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type StaggerVariant =
  | "rise"
  | "fan"
  | "cascade-x"
  | "flip"
  | "clip"
  | "spring"
  | "center-out"
  | "wipe";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** CSS selector for staggered children inside the root */
  itemSelector?: string;
  /** from: start | center | edges | end | random */
  from?: "start" | "center" | "edges" | "end" | "random";
  /** Distinct entrance for this group */
  variant?: StaggerVariant;
};

const CLEAR = "filter,clipPath,transform,x,y,scale,rotation,rotationX,skewX";

/**
 * Section-specific staggered entrances. Each variant should feel unlike the others.
 */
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
          rotation: 0,
          rotationX: 0,
          skewX: 0,
          filter: "none",
          clipPath: "none",
          clearProps: CLEAR,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = {
          trigger: root,
          start: "top 82%",
          toggleActions: "play none none none" as const,
          once: true,
        };

        if (variant === "fan") {
          gsap.set(items, {
            autoAlpha: 0,
            y: 48,
            rotation: (i: number) => (i % 2 === 0 ? -8 : 8),
            scale: 0.88,
            transformOrigin: "50% 100%",
          });
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            stagger: { each: 0.09, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "cascade-x") {
          gsap.set(items, {
            autoAlpha: 0,
            x: (i: number) => (i % 2 === 0 ? -56 : 56),
            y: 20,
          });
          gsap.to(items, {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: { each: 0.1, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "flip") {
          gsap.set(root, { perspective: 900 });
          gsap.set(items, {
            autoAlpha: 0,
            rotationX: -75,
            y: 30,
            transformOrigin: "50% 0%",
          });
          gsap.to(items, {
            autoAlpha: 1,
            rotationX: 0,
            y: 0,
            duration: 1,
            ease: "power3.out",
            stagger: { each: 0.12, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "clip") {
          gsap.set(items, {
            autoAlpha: 1,
            clipPath: "inset(0 0 100% 0)",
          });
          gsap.to(items, {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.9,
            ease: "power4.inOut",
            stagger: { each: 0.11, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "spring") {
          gsap.set(items, { autoAlpha: 0, y: 64, scale: 0.9 });
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.15,
            ease: "elastic.out(1, 0.45)",
            stagger: { each: 0.1, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "center-out") {
          gsap.set(items, {
            autoAlpha: 0,
            scale: 0.6,
            filter: "blur(8px)",
          });
          gsap.to(items, {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power2.out",
            stagger: { each: 0.08, from: "center" },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        if (variant === "wipe") {
          gsap.set(items, {
            autoAlpha: 1,
            clipPath: "inset(0 100% 0 0)",
            skewX: -4,
          });
          gsap.to(items, {
            clipPath: "inset(0 0% 0 0)",
            skewX: 0,
            duration: 1,
            ease: "power3.inOut",
            stagger: { each: 0.14, from },
            scrollTrigger: trigger,
            onComplete: () => gsap.set(items, { clearProps: CLEAR }),
          });
          return;
        }

        // rise (default)
        gsap.set(items, { autoAlpha: 0, y: 36, scale: 0.94 });
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
          stagger: { each: 0.07, from },
          scrollTrigger: trigger,
          onComplete: () => gsap.set(items, { clearProps: CLEAR }),
        });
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
