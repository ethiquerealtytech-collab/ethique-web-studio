"use client";

import { useLayoutEffect } from "react";

/** Marks the document when motion is allowed. Layout effect so reveals see the class before they subscribe. */
export function MotionFlag() {
  useLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const apply = () => {
      document.documentElement.classList.toggle("motion", media.matches);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return null;
}
