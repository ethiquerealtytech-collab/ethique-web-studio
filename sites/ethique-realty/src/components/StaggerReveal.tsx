"use client";

import { ElementType, ReactNode, useEffect, useRef } from "react";
import { observeReveal } from "@/lib/revealObserver";

/** Staggered entrances for a short list. One observer, transform and opacity only. */
export type StaggerVariant = "rise" | "fade" | "slide" | "soft-scale";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  itemSelector?: string;
  from?: "start" | "center" | "edges" | "end";
  variant?: StaggerVariant;
};

export function StaggerReveal({
  children,
  className = "",
  as: Tag = "div",
  variant = "rise",
}: Props) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    return observeReveal(el);
  }, []);

  const group =
    variant === "fade" ? "reveal-group reveal-group-fade" : "reveal-group";

  return (
    <Tag ref={rootRef} className={`${group} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
