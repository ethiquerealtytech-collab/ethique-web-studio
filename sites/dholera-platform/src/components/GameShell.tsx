"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { copy, type Locale } from "@/data/copy";
import { gameCopy, markers } from "@/data/game";
import { places, type Status } from "@/data/places";
import { GameMap } from "./GameMap";
import { SetLang } from "./SetLang";

const legendSwatch: Record<Status | "road", string> = {
  planned: "bg-paper border-ink",
  building: "bg-accent border-accent",
  verify: "bg-tidal border-tidal",
  road: "bg-[#2b3a46] border-[#2b3a46]",
};

export function GameShell({ locale }: { locale: Locale }) {
  const t = gameCopy[locale];
  const c = copy[locale];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = places.find((p) => p.id === selectedId) ?? null;
  const onSelect = useCallback((id: string) => setSelectedId(id), []);

  const ordered = markers
    .map((m) => places.find((p) => p.id === m.placeId))
    .filter((p): p is (typeof places)[number] => Boolean(p));

  return (
    <div className="min-h-dvh">
      <SetLang locale={locale} />
      <header className="wrap flex items-center justify-between gap-4 py-5">
        <Link href={locale === "hi" ? "/hi" : "/"} className="link text-sm">
          {t.back}
        </Link>
        <span className="text-sm font-semibold">{c.brand}</span>
      </header>

      <main className="wrap pb-16">
        <section className="pt-4">
          <h1 className="text-[1.9rem] leading-tight font-semibold tracking-tight md:text-[2.6rem]">{t.title}</h1>
          <p className="mt-3 max-w-2xl text-muted">{t.lead}</p>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <GameMap selectedId={selectedId} onSelect={onSelect} ariaLabel={`${t.title}. ${t.notToScale}`} />
            <p className="mt-2 text-xs text-muted">{t.notToScale}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted" aria-label="Legend">
              {(["planned", "building", "verify", "road"] as const).map((key) => (
                <li key={key} className="flex items-center gap-2">
                  <span className={`inline-block size-3 rounded-full border-2 ${legendSwatch[key]}`} aria-hidden="true" />
                  {t.legend[key]}
                </li>
              ))}
            </ul>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="card min-h-[12rem]" aria-live="polite">
              {selected ? (
                <>
                  <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                    {c.route.statusLabel[selected.status]}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight">{selected.name[locale]}</h2>
                  <p className="mt-3 leading-7">{selected.note[locale]}</p>
                </>
              ) : (
                <p className="text-muted">{t.panelHint}</p>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold tracking-tight">{t.listTitle}</h2>
              <ol className="mt-3 grid gap-2">
                {ordered.map((place, i) => {
                  const active = place.id === selectedId;
                  return (
                    <li key={place.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(place.id)}
                        aria-pressed={active}
                        className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2 text-left font-semibold transition-colors ${
                          active
                            ? "border-tidal bg-tidal/10"
                            : "border-rule bg-[#fbfaf6] hover:bg-tidal/5"
                        }`}
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs text-paper">
                          {i + 1}
                        </span>
                        <span className="flex-1">{place.name[locale]}</span>
                        <span className={`tag tag-${place.status}`}>{c.route.statusLabel[place.status]}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
