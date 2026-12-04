"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Pin = {
  id: string;
  title: string;
  cue: string;
  x: number;
  y: number;
};

type Bundle = {
  source: string;
  viewBox: string;
  layers: Record<string, string[]>;
  pins: Pin[];
};

const LAYER_STYLE: Record<
  string,
  { fill?: string; stroke?: string; strokeWidth?: number; opacity?: number }
> = {
  dsir: { fill: "rgba(15,51,38,0.08)", stroke: "rgba(15,51,38,0.35)", strokeWidth: 1.5 },
  activation: { fill: "rgba(107,74,47,0.18)", stroke: "rgba(107,74,47,0.55)", strokeWidth: 1.5 },
  airport: { fill: "rgba(184,146,74,0.2)", stroke: "rgba(184,146,74,0.7)", strokeWidth: 1.2 },
  expressway: { fill: "none", stroke: "rgba(107,74,47,0.85)", strokeWidth: 3 },
  civic: { fill: "rgba(15,51,38,0.12)", stroke: "rgba(15,51,38,0.4)", strokeWidth: 1 },
  allotted: { fill: "rgba(184,146,74,0.12)", stroke: "rgba(184,146,74,0.45)", strokeWidth: 1 },
};

const STORY_ORDER = [
  "expressway",
  "activation",
  "airport",
  "civic",
  "allotted",
] as const;

export function CorridorScrollMap() {
  const rootRef = useRef<HTMLElement>(null);
  const [bundle, setBundle] = useState<Bundle | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    fetch("/experiment/maps/corridor-bundle.json")
      .then((r) => r.json())
      .then((data: Bundle) => {
        if (!cancelled) setBundle(data);
      })
      .catch(() => {
        if (!cancelled) setBundle(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useGSAP(
    () => {
      if (!bundle || !rootRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        setActive(STORY_ORDER.length - 1);
        gsap.set("[data-map-layer]", { autoAlpha: 1 });
        gsap.set("[data-map-pin]", { autoAlpha: 1, scale: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pins = gsap.utils.toArray<HTMLElement>("[data-map-pin]");
        const layers = gsap.utils.toArray<HTMLElement>("[data-map-layer]");

        gsap.set(layers, { autoAlpha: 0.25 });
        gsap.set('[data-map-layer="dsir"]', { autoAlpha: 1 });
        gsap.set(pins, { autoAlpha: 0.25, scale: 0.7 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${window.innerHeight * STORY_ORDER.length * 0.85}`,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                STORY_ORDER.length - 1,
                Math.floor(self.progress * STORY_ORDER.length),
              );
              if (idx !== activeRef.current) {
                activeRef.current = idx;
                setActive(idx);
              }
            },
          },
        });

        STORY_ORDER.forEach((id, i) => {
          const at = i;
          tl.to(
            `[data-map-layer="${id}"]`,
            { autoAlpha: 1, duration: 0.35, ease: "none" },
            at,
          );
          tl.to(
            `[data-map-pin="${id}"]`,
            { autoAlpha: 1, scale: 1, duration: 0.35, ease: "none" },
            at,
          );
          if (i > 0) {
            const prev = STORY_ORDER[i - 1];
            tl.to(
              `[data-map-pin="${prev}"]`,
              { autoAlpha: 0.45, scale: 0.85, duration: 0.35, ease: "none" },
              at,
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [bundle] },
  );

  const pin = bundle?.pins.find((p) => p.id === STORY_ORDER[active]);

  return (
    <section
      ref={rootRef}
      className="relative min-h-dvh overflow-hidden bg-forest text-cream"
    >
      <div className="mx-auto grid min-h-dvh max-w-6xl gap-8 px-5 py-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:px-8 md:py-24">
        <div className="relative aspect-[10/11] w-full overflow-hidden rounded-sm bg-[#0a1f18]">
          {!bundle && (
            <p className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.16em] text-cream/40">
              Loading map…
            </p>
          )}
          {bundle && (
            <svg
              viewBox={bundle.viewBox}
              className="h-full w-full"
              role="img"
              aria-label="Dholera corridor schematic map"
            >
              <rect width="100%" height="100%" fill="#0a1f18" />

              {(["dsir", "activation", "allotted", "civic", "airport", "expressway"] as const).map(
                (key) => {
                  const style = LAYER_STYLE[key];
                  const paths = bundle.layers[key] || [];
                  return (
                    <g
                      key={key}
                      data-map-layer={key}
                      fill={style.fill || "none"}
                      stroke={style.stroke || "none"}
                      strokeWidth={style.strokeWidth || 1}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    >
                      {paths.map((d, i) => (
                        <path key={`${key}-${i}`} d={d} />
                      ))}
                    </g>
                  );
                },
              )}

              {bundle.pins.map((p) => (
                <g
                  key={p.id}
                  data-map-pin={p.id}
                  transform={`translate(${p.x} ${p.y})`}
                >
                  <circle r="14" fill="rgba(243,235,224,0.12)" />
                  <circle r="6" fill="#8A6545" stroke="#F3EBE0" strokeWidth="2" />
                </g>
              ))}
            </svg>
          )}
        </div>

        <div className="relative z-10 max-w-md">
          <p className="font-display text-sm italic text-cognac-soft">
            {String(active + 1).padStart(2, "0")} / {String(STORY_ORDER.length).padStart(2, "0")}
          </p>
          <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
            {pin?.title || "Corridor"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/70">
            {pin?.cue || "Scroll to walk the corridor."}
          </p>

          <ol className="mt-10 space-y-3">
            {STORY_ORDER.map((id, i) => {
              const item = bundle?.pins.find((p) => p.id === id);
              const on = i === active;
              return (
                <li
                  key={id}
                  className={`border-l pl-4 transition ${
                    on
                      ? "border-cognac-soft text-cream"
                      : "border-cream/20 text-cream/40"
                  }`}
                >
                  <p className="font-display text-lg">{item?.title}</p>
                </li>
              );
            })}
          </ol>

          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.16em] text-cream/35">
            Geometry derived from DICDL / DSIRDA public layers
          </p>
        </div>
      </div>
    </section>
  );
}
