"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export type PlaceReelSlide = {
  slug: string;
  title: string;
  cue: string;
  alt: string;
  image: string | null;
  state: "live" | "plan";
};

type Props = {
  slides: PlaceReelSlide[];
  liveLabel: string;
  planLabel: string;
  readNote: string;
  nextLabel: string;
  prevLabel: string;
};

/** Horizontal gallery that keeps moving until a person hovers, focuses, or touches it. */
export function PlaceReel({
  slides,
  liveLabel,
  planLabel,
  readNote,
  nextLabel,
  prevLabel,
}: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const el = scrollerRef.current;
      if (el && !pausedRef.current) {
        const half = el.scrollWidth / 2;
        el.scrollLeft += ((now - last) / 1000) * 36;
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [slides.length]);

  const pause = () => {
    pausedRef.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
  };

  const resumeSoon = () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, 1400);
  };

  const nudge = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    pause();
    const card = el.querySelector<HTMLElement>("[data-place-card]");
    const width = (card?.offsetWidth ?? 280) + 20;
    el.scrollBy({ left: dir * width, behavior: "smooth" });
    resumeSoon();
  };

  const loop = [...slides, ...slides];

  return (
    <div
      onMouseEnter={pause}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={pause}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          pausedRef.current = false;
        }
      }}
    >
      <div className="mb-5 flex justify-end gap-3">
        <button type="button" className="btn-ghost place-reel-btn" onClick={() => nudge(-1)}>
          {prevLabel}
        </button>
        <button type="button" className="btn-ghost place-reel-btn" onClick={() => nudge(1)}>
          {nextLabel}
        </button>
      </div>
      <div
        ref={scrollerRef}
        className="place-reel"
        onPointerDown={pause}
        onPointerUp={resumeSoon}
        onPointerCancel={resumeSoon}
      >
        <ul className="flex w-max gap-5 pr-5">
          {loop.map((slide, index) => {
            const duplicate = index >= slides.length;
            return (
              <li
                key={`${slide.slug}-${index}`}
                data-place-card
                className={`w-[min(78vw,22rem)] shrink-0 ${
                  slide.slug === "dholera-master-plan" ? "md:w-[28rem]" : ""
                }`}
                aria-hidden={duplicate || undefined}
              >
                <Link
                  href={`/stories/${slide.slug}`}
                  tabIndex={duplicate ? -1 : undefined}
                  className="place-card group block"
                >
                  <div
                    className={`relative aspect-[3/2] overflow-hidden ${
                      slide.slug === "dholera-master-plan"
                        ? "border border-cognac/20 bg-cream"
                        : "media-ground"
                    }`}
                  >
                    {slide.image ? (
                      <Image
                        src={slide.image}
                        alt={duplicate ? "" : slide.alt}
                        fill
                        sizes="(min-width: 768px) 28rem, 78vw"
                        className={
                          slide.slug === "dholera-master-plan"
                            ? "object-contain p-2"
                            : "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                        }
                      />
                    ) : null}
                  </div>
                  <div className="pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cognac">
                      {slide.state === "live" ? liveLabel : planLabel}
                    </p>
                    <h3 className="mt-2 font-display text-3xl leading-tight text-forest">
                      {slide.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-forest/70">{slide.cue}</p>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-forest/55 group-hover:text-cognac">
                      {readNote}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
