"use client";

import { ElementType, ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Restrained entrances for counsel-grade pages. */
export type RevealVariant =
  | "rise"
  | "fade"
  | "slide-start"
  | "slide-end"
  | "soft-scale"
  | "soft-blur";

type Tone = "default" | "premium";

type Props = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: ElementType;
  variant?: RevealVariant;
  /** @deprecated use variant. premium → soft-blur, default → rise */
  tone?: Tone;
};

const CLEAR = "filter,transform,x,y,scale";

function fromState(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "fade":
      return { autoAlpha: 0 };
    case "slide-start":
      return { autoAlpha: 0, x: -28 };
    case "slide-end":
      return { autoAlpha: 0, x: 28 };
    case "soft-scale":
      return { autoAlpha: 0, y: 16, scale: 0.98 };
    case "soft-blur":
      return { autoAlpha: 0, y: 24, filter: "blur(6px)" };
    case "rise":
    default:
      return { autoAlpha: 0, y: 24 };
  }
}

function toState(variant: RevealVariant): gsap.TweenVars {
  const base = {
    autoAlpha: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    ease: "power2.out" as const,
  };

  switch (variant) {
    case "fade":
      return { ...base, duration: 0.7 };
    case "slide-start":
    case "slide-end":
      return { ...base, duration: 0.85 };
    case "soft-scale":
      return { ...base, duration: 0.9 };
    case "soft-blur":
      return { ...base, duration: 1 };
    case "rise":
    default:
      return { ...base, duration: 0.8 };
  }
}

function resolveVariant(
  variant: RevealVariant | undefined,
  tone: Tone,
): RevealVariant {
  if (variant) return variant;
  return tone === "premium" ? "soft-blur" : "rise";
}

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  as: Tag = "div",
  variant,
  tone = "default",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const motion = resolveVariant(variant, tone);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: "none",
          clearProps: CLEAR,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Keep content visible in the DOM for crawlers until the tween starts.
        gsap.fromTo(el, fromState(motion), {
          ...toState(motion),
          delay: delayMs / 1000,
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
          onComplete: () => {
            gsap.set(el, { clearProps: CLEAR });
          },
        });
      });

      return () => mm.revert();
    },
    { dependencies: [delayMs, motion] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
