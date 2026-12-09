"use client";

import { useState } from "react";
import type { CorridorPlace } from "@/data/corridor";
import { copy, formatAsOf, type Locale } from "@/data/copy";

/** The route line: one list of places, one note open at a time. Statuses come from the shared file. */
export function RouteList({ locale, places }: { locale: Locale; places: CorridorPlace[] }) {
  const t = copy[locale].route;
  const [openId, setOpenId] = useState<string>(places[0]?.id ?? "");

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
              <div id={`note-${place.id}`} className="route-note">
                {place.caution ? <p className="mb-2 font-semibold text-ink">{place.caution[locale]}</p> : null}
                <p>{place.note[locale]}</p>
                <p className="mt-3 text-sm">
                  <a className="link" href={place.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {t.source}: {place.sourceTitle}
                  </a>
                </p>
                <p className="mt-1 text-sm">
                  {t.asOf} {formatAsOf(place.asOf, locale)}
                </p>
                {place.approximate ? <p className="mt-1 text-sm">{t.approximate}</p> : null}
              </div>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
