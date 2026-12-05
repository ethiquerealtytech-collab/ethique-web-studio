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

const CLEAR = "filter,transform,x,y,scale,opacity,visibility";

function fromState(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "fade":
      return { autoAlpha: 0 };
    case "slide-start":
      return { autoAlpha: 0, x: -24 };
    case "slide-end":
      return { autoAlpha: 0, x: 24 };
    case "soft-scale":
      return { autoAlpha: 0, y: 14, scale: 0.985 };
    case "soft-blur":
      // Soft rise only. Blur filters bloom and cost paint on scroll.
      return { autoAlpha: 0, y: 20 };
    case "rise":
    default:
      return { autoAlpha: 0, y: 20 };
  }
}

function toState(variant: RevealVariant): gsap.TweenVars {
  const base = {
    autoAlpha: 1,
    x: 0,
    y: 0,
    scale: 1,
    ease: "power2.out" as const,
  };

  switch (variant) {
    case "fade":
      return { ...base, duration: 0.65 };
    case "slide-start":
    case "slide-end":
      return { ...base, duration: 0.8 };
    case "soft-scale":
      return { ...base, duration: 0.85 };
    case "soft-blur":
      return { ...base, duration: 0.9 };
    case "rise":
    default:
      return { ...base, duration: 0.75 };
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
          clearProps: CLEAR,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hide immediately so we never flash visible → hidden → animate.
        // Copy remains in the HTML source for crawlers.
        gsap.set(el, fromState(motion));
        gsap.to(el, {
          ...toState(motion),
          delay: delayMs / 1000,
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
