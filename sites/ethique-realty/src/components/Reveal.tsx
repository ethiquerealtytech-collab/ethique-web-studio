"use client";

import { ElementType, ReactNode, useEffect, useRef } from "react";
import { observeReveal } from "@/lib/revealObserver";

/** Quiet entrances. Transform and opacity only, one shared observer. */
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

function variantClass(variant: RevealVariant) {
  switch (variant) {
    case "fade":
      return "reveal reveal-fade";
    case "slide-start":
      return "reveal reveal-left";
    case "slide-end":
      return "reveal reveal-right";
    default:
      return "reveal";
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

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeReveal(el);
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${variantClass(motion)} ${className}`.trim()}
      style={{ ["--d" as string]: `${delayMs}ms` }}
    >
      {children}
    </Tag>
  );
}
