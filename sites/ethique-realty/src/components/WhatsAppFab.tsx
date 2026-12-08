"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

type Props = {
  label?: string;
  enquireLabel?: string;
};

export function WhatsAppFab({
  label = "WhatsApp",
  enquireLabel = "Enquire now",
}: Props) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (y < 48) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition duration-300${
        hidden ? " pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      <a
        href="#enquire"
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : undefined}
        className="btn-cta shadow-lg"
      >
        {enquireLabel}
      </a>
      <a
        href="https://wa.me/918595111222"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        aria-hidden={hidden}
        tabIndex={hidden ? -1 : undefined}
        className="wa-fab"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
