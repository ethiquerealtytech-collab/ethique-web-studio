"use client";

import {
  ElementType,
  ReactNode,
  useRef,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: ElementType;
};

export function Reveal({
  children,
  className = "",
  delayMs = 0,
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1, y: 0 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(el, { autoAlpha: 0, y: 28 });
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          delay: delayMs / 1000,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { dependencies: [delayMs] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
