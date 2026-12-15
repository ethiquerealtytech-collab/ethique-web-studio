"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/site";

type Props = {
  enquire?: string;
  whatsapp: string;
};

/**
 * Floating WhatsApp button. Hides on scroll down, returns on scroll up
 * so it stays out of the way while reading.
 */
export function ContactDock({ whatsapp }: Props) {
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
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsapp}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`wa-fab${hidden ? " is-hidden" : ""}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
