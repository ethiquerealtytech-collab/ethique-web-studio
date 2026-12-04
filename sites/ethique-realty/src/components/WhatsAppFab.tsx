"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

type Props = {
  label?: string;
};

export function WhatsAppFab({ label = "WhatsApp" }: Props) {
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
      href="https://wa.me/918595111222"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`wa-fab fixed bottom-5 right-5 z-50${hidden ? " is-hidden" : ""}`}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
