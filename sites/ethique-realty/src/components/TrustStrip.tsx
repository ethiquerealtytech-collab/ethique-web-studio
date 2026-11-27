"use client";

import { useEffect, useRef, useState } from "react";

const items = [
  { label: "Location", value: "Dholera Smart City" },
  { label: "Site visits", value: "Personally guided" },
  { label: "Our promise", value: "Verified documentation" },
  { label: "Response time", value: "Within 24 hours" },
];

export function TrustStrip() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="border-y border-forest/10 bg-cream-deep"
      aria-label="Key highlights"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px md:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.label}
            className={`trust-cell bg-cream px-5 py-7 md:px-7 ${
              visible ? "is-visible" : ""
            }`}
            style={{ transitionDelay: `${i * 110}ms` }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest/45">
              {item.label}
            </p>
            <p className="mt-2 font-display text-2xl tracking-wide text-forest md:text-[1.7rem] md:leading-snug">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
