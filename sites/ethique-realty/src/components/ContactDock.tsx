"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site";

type Props = {
  enquire: string;
  whatsapp: string;
};

/**
 * Enquire rests as a dark-brown sliver on the right edge.
 * A tap slides the words out. The words themselves go to the form.
 * WhatsApp is the round green button. On a phone it sits in the bottom-right corner.
 * The enquire tab stays on the right edge, around the middle of the screen.
 */
export function ContactDock({ enquire, whatsapp }: Props) {
  const [open, setOpen] = useState(false);
  const tabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!tabRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const scrollToEnquire = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("enquire");
    setOpen(false);
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#enquire`);
  };

  return (
    <div className="contact-dock">
      <div ref={tabRef} className={`contact-dock-enquire${open ? " is-open" : ""}`}>
        <button
          type="button"
          className="contact-dock-peek"
          aria-expanded={open}
          aria-controls="enquire-tab-label"
          aria-label={enquire}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="contact-dock-chevron" aria-hidden>
            <svg viewBox="0 0 12 12" width="12" height="12">
              <path
                d="M7.6 2.2 3.8 6l3.8 3.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
        <a
          id="enquire-tab-label"
          href="#enquire"
          className="contact-dock-label"
          tabIndex={open ? 0 : -1}
          onClick={scrollToEnquire}
        >
          {enquire}
        </a>
      </div>
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp}
        className="wa-fab"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
