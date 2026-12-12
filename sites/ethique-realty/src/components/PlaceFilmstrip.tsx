"use client";

import { ReactNode, useEffect, useRef } from "react";

/** Slow sideways drift. Stops while the pointer or focus is on the strip. */
export function PlaceFilmstrip({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let paused = false;
    let frame = 0;
    let dir = 1;

    const tick = () => {
      if (!paused && el.scrollWidth > el.clientWidth + 8) {
        const max = el.scrollWidth - el.clientWidth;
        el.scrollLeft += 0.45 * dir;
        if (el.scrollLeft >= max - 1) dir = -1;
        if (el.scrollLeft <= 0) dir = 1;
      }
      frame = requestAnimationFrame(tick);
    };

    const pause = () => {
      paused = true;
    };
    const play = () => {
      paused = false;
    };

    frame = requestAnimationFrame(tick);
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", play);
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", play);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchend", play);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", play);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", play);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchend", play);
    };
  }, []);

  return (
    <div ref={ref} className="filmstrip filmstrip-auto mx-auto mt-12 max-w-6xl">
      {children}
    </div>
  );
}
