"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type PlaceDeckSlide = {
  slug: string;
  title: string;
  cue: string;
  alt: string;
  image: string | null;
};

type Props = {
  slides: PlaceDeckSlide[];
  label: string;
  readNote: string;
  nextLabel: string;
  prevLabel: string;
};

export function PlaceDeck({
  slides,
  label,
  readNote,
  nextLabel,
  prevLabel,
}: Props) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [drag, setDrag] = useState(0);
  const startX = useRef<number | null>(null);
  const count = slides.length;

  const go = (step: 1 | -1) => {
    setDir(step);
    setDrag(0);
    setIndex((i) => (i + step + count) % count);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    startX.current = event.clientX;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current == null) return;
    setDrag(event.clientX - startX.current);
  };

  const endDrag = (clientX: number) => {
    if (startX.current == null) return;
    const dx = clientX - startX.current;
    startX.current = null;
    if (dx <= -56) go(1);
    else if (dx >= 56) go(-1);
    else setDrag(0);
  };

  const slide = slides[index];
  if (!slide || count === 0) return null;

  const countLabel = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;

  return (
    <section
      className="place-deck relative min-h-[82vh] w-full overflow-hidden md:min-h-[92vh]"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(event) => endDrag(event.clientX)}
      onPointerCancel={() => {
        startX.current = null;
        setDrag(0);
      }}
    >
      <div
        key={slide.slug}
        className={dir === 1 ? "place-deck-next absolute inset-0" : "place-deck-prev absolute inset-0"}
        style={drag === 0 ? undefined : { transform: `translateX(${drag}px)`, animation: "none" }}
      >
        {slide.image ? (
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-forest-mid" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(11,35,25,0.88)_0%,rgba(11,35,25,0.42)_46%,rgba(11,35,25,0.12)_100%)]"
        />
        <div className="relative z-10 mx-auto flex h-full min-h-[82vh] w-full max-w-6xl flex-col justify-end px-6 py-10 md:min-h-[92vh] md:px-12 md:py-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cognac-soft">
            {countLabel}
          </p>
          <h3 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] text-cream md:text-6xl">
            {slide.title}
          </h3>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/80">{slide.cue}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-cognac/30 pt-8">
            <Link href={`/stories/${slide.slug}`} className="btn-cta">
              {readNote}
            </Link>
            <div className="flex gap-3">
              <button type="button" className="btn-ghost min-w-0" onClick={() => go(-1)}>
                {prevLabel}
              </button>
              <button type="button" className="btn-ghost min-w-0" onClick={() => go(1)}>
                {nextLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
