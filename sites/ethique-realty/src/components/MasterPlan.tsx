"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { V2Copy } from "@/data/v2Copy";
import { planZones } from "@/data/v2Media";

const PLAN_WEBP = "/v2/dholera-sir-schematic.webp";
const PLAN_PNG = "/v2/dholera-sir-schematic.jpg";
// Schematic drawn from DSIRDA figures and labelled "Not the official map" (checked 29 Dec 2026).
// Set to false to fall back to the note and official link only.
const SHOW_PLAN_IMAGE = true;
const OFFICIAL_SITE = "https://dholera.gujarat.gov.in/";
const PLAN_W = 2560;
const PLAN_H = 1446;

type Props = {
  copy: V2Copy;
};

function PlanPicture({
  alt,
  className,
  zoomed,
}: {
  alt: string;
  className?: string;
  zoomed?: boolean;
}) {
  return (
    <picture>
      <source srcSet={PLAN_WEBP} type="image/webp" />
      <img
        src={PLAN_PNG}
        alt={alt}
        width={PLAN_W}
        height={PLAN_H}
        className={className}
        style={zoomed ? { width: PLAN_W, maxWidth: "none", height: "auto" } : undefined}
        decoding="async"
      />
    </picture>
  );
}

export function MasterPlan({ copy }: Props) {
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      openRef.current?.focus();
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setZoomed(false);
  };

  if (!SHOW_PLAN_IMAGE) {
    return (
      <section id="master-plan" className="section bg-cream">
        <div className="section-wrap">
          <Reveal variant="rise">
            <p className="chapter-mark">{copy.planMark}</p>
            <h2 className="section-title max-w-3xl text-forest">{copy.planTitle}</h2>
            <p className="mt-5 max-w-2xl text-forest/75">{copy.planPendingLead}</p>
          </Reveal>
          <div className="corner-frame mt-10 max-w-2xl bg-beige">
            <p className="text-base leading-relaxed text-forest/80">{copy.planPendingNote}</p>
            <a
              className="plan-official-link mt-6 inline-flex min-h-11 items-center border border-forest px-5 text-sm text-forest"
              href={OFFICIAL_SITE}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.planOfficialCta}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="master-plan" className="section bg-cream">
      <div className="section-wrap">
        <Reveal variant="rise">
          <p className="chapter-mark">{copy.planMark}</p>
          <h2 className="section-title max-w-3xl text-forest">{copy.planTitle}</h2>
          <p className="mt-5 max-w-2xl text-forest/70">{copy.planLead}</p>
        </Reveal>

        <div className="plan-card mt-10">
          <button
            ref={openRef}
            type="button"
            className="plan-open"
            onClick={() => setOpen(true)}
          >
            <PlanPicture alt={copy.planAlt} className="plan-still" />
            <span className="plan-open-label">{copy.planExpand}</span>
          </button>
          <div className="px-1 pt-5 md:px-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest/45">
              {copy.planLegend}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {planZones.map((zone) => (
                <li key={zone} className="plan-zone">
                  {zone}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-forest/75">{copy.planCheckNote}</p>
            <a
              className="plan-official-link mt-4 inline-flex min-h-11 items-center border border-forest px-5 text-sm text-forest"
              href={OFFICIAL_SITE}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.planOfficialCta}
            </a>
          </div>
        </div>
      </div>

      {open ? (
        <div className="plan-lightbox">
          <button
            type="button"
            className="plan-lightbox-backdrop"
            aria-label={copy.planClose}
            onClick={close}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="plan-lightbox-dialog"
          >
            <div className="plan-lightbox-bar">
              <p id={titleId} className="font-display text-lg leading-tight text-cream md:text-2xl">
                {copy.planTitle}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  className="plan-lightbox-btn"
                  onClick={() => setZoomed((value) => !value)}
                >
                  {zoomed ? copy.planZoomOut : copy.planZoomIn}
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="plan-lightbox-btn"
                  onClick={close}
                >
                  {copy.planClose}
                </button>
              </div>
            </div>
            <div className={`plan-stage${zoomed ? " is-zoomed" : ""}`}>
              <PlanPicture alt={copy.planAlt} className="plan-stage-img" zoomed={zoomed} />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
