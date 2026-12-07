"use client";

import { useState } from "react";
import { copy, type Locale } from "@/data/copy";
import { places } from "@/data/places";

/** The route line: one list of places, one note open at a time. */
export function RouteList({ locale }: { locale: Locale }) {
  const t = copy[locale].route;
  const [openId, setOpenId] = useState<string>(places[0].id);

  return (
    <ol className="route">
      {places.map((place) => {
        const open = openId === place.id;
        return (
          <li key={place.id} className="route-item">
            <span className={`route-dot route-dot-${place.status}`} aria-hidden="true" />
            <button
              type="button"
              className="route-btn"
              aria-expanded={open}
              aria-controls={`note-${place.id}`}
              onClick={() => setOpenId(open ? "" : place.id)}
            >
              <span className="route-name">{place.name[locale]}</span>
              <span className={`tag tag-${place.status}`}>{t.statusLabel[place.status]}</span>
            </button>
            {open ? (
              <p id={`note-${place.id}`} className="route-note">
                {place.note[locale]}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
