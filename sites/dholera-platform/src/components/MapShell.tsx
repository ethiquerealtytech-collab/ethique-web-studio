"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { CorridorMap } from "./CorridorMap";
import { SetLang } from "./SetLang";
import type { CorridorPlace, GeoCollection, PlotProps, PlotStatus } from "@/data/corridor";
import { copy, formatAsOf, formatInr, plotWhatsappLink, whatsappLink, type Locale } from "@/data/copy";

type Focus = { target: string; nonce: number };

const placeSwatch: Record<string, string> = {
  open: "bg-tidal border-tidal",
  building: "bg-accent border-accent",
  target: "bg-paper border-ink",
  planned: "border-tidal bg-tidal/15",
  reported: "border-muted bg-muted/20",
};

const plotSwatch: Record<PlotStatus, string> = {
  available: "bg-tidal border-tidal",
  booked: "bg-accent border-accent",
  sold: "border-[#8a8478] bg-[#8a8478]",
};

export function MapShell({ locale, places }: { locale: Locale; places: CorridorPlace[] }) {
  const t = copy[locale];
  const [placesGeo, setPlacesGeo] = useState<GeoCollection | null>(null);
  const [plots, setPlots] = useState<GeoCollection | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [tileProblem, setTileProblem] = useState(false);
  const [placeId, setPlaceId] = useState<string | null>(null);
  const [plotId, setPlotId] = useState<string | null>(null);
  const [focus, setFocus] = useState<Focus | null>(null);

  useEffect(() => {
    let cancel = false;
    Promise.all([
      fetch("/geo/places.geojson").then((response) => {
        if (!response.ok) throw new Error("places");
        return response.json();
      }),
      fetch("/plots/layout.geojson").then((response) => {
        if (!response.ok) throw new Error("plots");
        return response.json();
      }),
    ])
      .then(([placeData, plotData]) => {
        if (cancel) return;
        setPlacesGeo(placeData as GeoCollection);
        setPlots(plotData as GeoCollection);
      })
      .catch(() => {
        if (!cancel) setLoadError(true);
      });
    return () => {
      cancel = true;
    };
  }, []);

  const selectPlace = useCallback((id: string) => {
    setPlaceId(id);
    setPlotId(null);
    setFocus({ target: `place:${id}`, nonce: Date.now() });
  }, []);

  const selectPlot = useCallback((id: string) => {
    setPlotId(id);
    setPlaceId(null);
    setFocus({ target: `plot:${id}`, nonce: Date.now() });
  }, []);

  const place = places.find((item) => item.id === placeId) ?? null;
  const plotFeature = plots?.features.find((item) => item.properties.id === plotId) ?? null;
  const plot = (plotFeature?.properties ?? null) as PlotProps | null;
  const sampleLayout = plots?.sample !== false;

  return (
    <div className="min-h-dvh">
      <SetLang locale={locale} />
      <header className="wrap flex items-center justify-between gap-4 py-5">
        <Link href={locale === "hi" ? "/hi" : "/"} className="link text-sm">
          {t.map.back}
        </Link>
        <span className="text-sm font-semibold">{t.brand}</span>
        <Link href={t.switchTo.href} className="link text-sm" lang={locale === "hi" ? "en" : "hi"}>
          {t.switchTo.label}
        </Link>
      </header>

      <main id="content" className="wrap pb-16">
        <section className="pt-2">
          <h1 className="text-[1.9rem] leading-tight font-semibold tracking-tight md:text-[2.6rem]">{t.map.title}</h1>
          <p className="mt-3 max-w-2xl text-muted">{t.map.lead}</p>
        </section>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.45fr_0.85fr]">
          <div>
            {placesGeo && plots ? (
              <CorridorMap
                places={places}
                placesGeo={placesGeo}
                plots={plots}
                selectedPlaceId={placeId}
                selectedPlotId={plotId}
                focus={focus}
                ariaLabel={t.map.canvasLabel}
                onSelectPlace={selectPlace}
                onSelectPlot={selectPlot}
                onTileProblem={() => setTileProblem(true)}
              />
            ) : (
              <div className="grid h-[min(70vh,720px)] min-h-[420px] place-items-center rounded-md border border-rule bg-[#e7e2d6] px-6 text-center text-muted">
                {loadError ? t.map.shapesProblem : t.map.loading}
              </div>
            )}
            {tileProblem ? <p className="mt-2 text-sm text-tidal">{t.map.tileProblem}</p> : null}
            <p className="mt-2 text-sm text-muted">{t.map.guideNote}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => setFocus({ target: "corridor", nonce: Date.now() })}>
                {t.map.showCorridor}
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setFocus({ target: "sample", nonce: Date.now() })}>
                {t.map.showSample}
              </button>
            </div>
            <div className="mt-4 grid gap-3 text-xs text-muted sm:grid-cols-2">
              <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={t.map.legendPlaces}>
                {(["open", "building", "target", "planned"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2">
                    <span className={`inline-block size-3 rounded-full border-2 ${placeSwatch[key]}`} aria-hidden="true" />
                    {t.route.statusLabel[key]}
                  </li>
                ))}
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0.5 w-5 bg-tidal" aria-hidden="true" />
                  {t.map.expressway}
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-0 w-5 border-t-2 border-dashed border-ink" aria-hidden="true" />
                  {t.map.rail}
                </li>
              </ul>
              <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label={t.map.legendPlots}>
                {(["available", "booked", "sold"] as const).map((key) => (
                  <li key={key} className="flex items-center gap-2">
                    <span className={`inline-block size-3 border-2 ${plotSwatch[key]}`} aria-hidden="true" />
                    {t.map.plotStatus[key]}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 text-xs text-muted">{t.map.tilesCredit}</p>
          </div>

          <aside className="flex flex-col gap-6">
            <div className="card min-h-[12rem] lg:sticky lg:top-4" aria-live="polite">
              {plot ? (
                <PlotPanel locale={locale} plot={plot} sample={sampleLayout || plot.sample === true} />
              ) : place ? (
                <PlacePanel locale={locale} place={place} />
              ) : (
                <p className="text-muted">{t.map.panelEmpty}</p>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold tracking-tight">{t.map.listPlaces}</h2>
              <ol className="mt-3 grid gap-2">
                {places.map((item, index) => {
                  const active = item.id === placeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectPlace(item.id)}
                        aria-pressed={active}
                        className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2 text-left font-semibold ${
                          active ? "border-tidal bg-tidal/10" : "border-rule bg-[#fbfaf6] hover:bg-tidal/5"
                        }`}
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs text-paper">
                          {index + 1}
                        </span>
                        <span className="flex-1">{item.name[locale]}</span>
                        <span className={`tag tag-${item.status}`}>{t.route.statusLabel[item.status]}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div>
              <h2 className="text-lg font-semibold tracking-tight">{t.map.listPlots}</h2>
              <ul className="mt-3 grid gap-2">
                {(plots?.features ?? []).map((feature) => {
                  const item = feature.properties as unknown as PlotProps;
                  const active = item.id === plotId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectPlot(item.id)}
                        aria-pressed={active}
                        className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2 text-left ${
                          active ? "border-tidal bg-tidal/10" : "border-rule bg-[#fbfaf6] hover:bg-tidal/5"
                        }`}
                      >
                        <span className="font-semibold">{item.id}</span>
                        <span className="flex-1 text-sm text-muted">
                          {item.sizeSqYd} {t.map.sizeUnit}
                        </span>
                        <span className={`tag tag-plot-${item.status}`}>{t.map.plotStatus[item.status]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function PlacePanel({ locale, place }: { locale: Locale; place: CorridorPlace }) {
  const t = copy[locale];
  return (
    <>
      <p className={`tag tag-${place.status}`}>{t.route.statusLabel[place.status]}</p>
      {place.caution ? <p className="mt-3 font-semibold leading-6">{place.caution[locale]}</p> : null}
      <h2 className="mt-2 text-xl font-semibold tracking-tight">{place.name[locale]}</h2>
      <p className="mt-3 leading-7">{place.note[locale]}</p>
      {place.approximate ? <p className="mt-3 text-sm text-muted">{t.route.approximate}</p> : null}
      <p className="mt-3 text-sm">
        <a className="link" href={place.sourceUrl} target="_blank" rel="noopener noreferrer">
          {t.route.source}: {place.sourceTitle}
        </a>
      </p>
      <p className="mt-1 text-sm text-muted">
        {t.route.asOf} {formatAsOf(place.asOf, locale)}
      </p>
      <a href={whatsappLink(locale)} className="btn btn-primary mt-5" target="_blank" rel="noopener noreferrer">
        {t.map.visit}
      </a>
    </>
  );
}

function PlotPanel({ locale, plot, sample }: { locale: Locale; plot: PlotProps; sample: boolean }) {
  const t = copy[locale];
  return (
    <>
      {sample ? <p className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-paper">{t.map.sampleBanner}</p> : null}
      <p className={`tag tag-plot-${plot.status} mt-3`}>{t.map.plotStatus[plot.status]}</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight">{plot.id}</h2>
      <dl className="mt-3 grid gap-2 text-sm leading-6">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.map.layout}</dt>
          <dd className="font-semibold">{plot.project}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.map.size}</dt>
          <dd className="font-semibold">
            {plot.sizeSqYd} {t.map.sizeUnit}
          </dd>
        </div>
        <div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">{t.map.price}</dt>
            <dd className="text-right font-semibold">{plot.priceInr != null ? formatInr(plot.priceInr) : t.map.noPrice}</dd>
          </div>
          {plot.priceInr != null ? <p className="mt-1 text-right text-muted">{t.map.priceLabel}</p> : null}
        </div>
      </dl>
      <a
        href={plotWhatsappLink(locale, plot.id, sample)}
        className="btn btn-primary mt-5 w-full"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.map.askPlot}
      </a>
    </>
  );
}
