"use client";

import { ElementType, ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type RevealVariant =
  | "rise"
  | "blur"
  | "slide-start"
  | "slide-end"
  | "scale"
  | "clip-wipe"
  | "mask-up"
  | "drop"
  | "skew"
  | "zoom-out"
  | "rotate";

type Tone = "default" | "premium";

type Props = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: ElementType;
  /** Named entrance. Prefer this over tone for distinct section motion. */
  variant?: RevealVariant;
  /** @deprecated use variant. premium → blur, default → rise */
  tone?: Tone;
};

const CLEAR =
  "filter,clipPath,transform,x,y,scale,rotation,skewY,skewX";

function fromState(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "blur":
      return {
        autoAlpha: 0,
        y: 48,
        scale: 0.97,
        filter: "blur(10px)",
      };
    case "slide-start":
      return { autoAlpha: 0, x: -72, y: 8 };
    case "slide-end":
      return { autoAlpha: 0, x: 72, y: 8 };
    case "scale":
      return { autoAlpha: 0, scale: 0.78, y: 24 };
    case "clip-wipe":
      return {
        autoAlpha: 1,
        clipPath: "inset(0 100% 0 0)",
      };
    case "mask-up":
      return {
        autoAlpha: 1,
        clipPath: "inset(100% 0 0 0)",
      };
    case "drop":
      return { autoAlpha: 0, y: -56, scale: 1.04 };
    case "skew":
      return { autoAlpha: 0, y: 40, skewY: 5 };
    case "zoom-out":
      return { autoAlpha: 0, scale: 1.18, filter: "blur(6px)" };
    case "rotate":
      return { autoAlpha: 0, y: 36, rotation: 3.5, transformOrigin: "left bottom" };
    case "rise":
    default:
      return { autoAlpha: 0, y: 32 };
  }
}

function toState(variant: RevealVariant): gsap.TweenVars {
  switch (variant) {
    case "blur":
      return {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.15,
        ease: "power3.out",
      };
    case "slide-start":
    case "slide-end":
      return {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 0.95,
        ease: "power3.out",
      };
    case "scale":
      return {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.9,
        ease: "back.out(1.4)",
      };
    case "clip-wipe":
      return {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.05,
        ease: "power4.inOut",
      };
    case "mask-up":
      return {
        clipPath: "inset(0% 0 0 0)",
        duration: 1.1,
        ease: "power4.inOut",
      };
    case "drop":
      return {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "bounce.out",
      };
    case "skew":
      return {
        autoAlpha: 1,
        y: 0,
        skewY: 0,
        duration: 0.95,
        ease: "power3.out",
      };
    case "zoom-out":
      return {
        autoAlpha: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power2.out",
      };
    case "rotate":
      return {
        autoAlpha: 1,
        y: 0,
        rotation: 0,
        duration: 1,
        ease: "power3.out",
      };
    case "rise":
    default:
      return {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power2.out",
      };
  }
}

function resolveVariant(
  variant: RevealVariant | undefined,
  tone: Tone,
): RevealVariant {
  if (variant) return variant;
  return tone === "premium" ? "blur" : "rise";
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
          rotation: 0,
          skewY: 0,
          filter: "none",
          clipPath: "none",
          clearProps: CLEAR,
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
