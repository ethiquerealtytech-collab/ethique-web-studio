import NextLink from "next/link";
import { CorridorScrollMap } from "@/components/experiment/CorridorScrollMap";

export const metadata = {
  title: "Experiment: Corridor map | Ethique Realty",
  robots: { index: false, follow: false },
};

export default function ExperimentPage() {
  return (
    <div className="min-h-dvh bg-cream text-ink">
      <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
          <NextLink
            href="/"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-forest/60 hover:text-cognac"
          >
            Back to site
          </NextLink>
          <p className="font-display text-lg text-forest">Corridor map lab</p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cognac">
            Experiment
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <p className="font-display text-sm italic text-cognac">Lab note</p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-forest md:text-5xl">
          Scroll the corridor into place
        </h1>
        <p className="mt-5 text-base leading-relaxed text-forest/70">
          Experimental page. Map geometry is derived from DICDL / DSIRDA public
          planning layers. Not a surveyed legal boundary. Scroll to light
          expressway, activation area, airport, civic anchors, and allotments.
        </p>
      </section>

      <CorridorScrollMap />

      <section className="border-t border-forest/10 bg-beige px-5 py-14 md:px-8">
        <div className="mx-auto max-w-3xl space-y-3 text-sm leading-relaxed text-forest/65">
          <p>
            Assets live in{" "}
            <code className="font-mono text-xs text-cognac">
              public/experiment/maps/
            </code>
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>GeoJSON footprints (DSIR, activation, airport, expressway)</li>
            <li>Split TP schemes PDF + PNG reference</li>
            <li>Simplified SVG corridor bundle for this scroll story</li>
          </ul>
          <p>
            Source:{" "}
            <a
              className="text-cognac underline-offset-2 hover:underline"
              href="https://dholera.gujarat.gov.in/dicdl_web_portal/static/src/activation_area_map/index.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              DICDL activation area map
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
