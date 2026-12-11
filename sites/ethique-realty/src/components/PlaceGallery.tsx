import Image from "next/image";
import Link from "next/link";

export type PlaceGallerySlide = {
  slug: string;
  title: string;
  cue: string;
  alt: string;
  image: string | null;
  state: "live" | "plan";
};

type Props = {
  slides: PlaceGallerySlide[];
  liveLabel: string;
  planLabel: string;
  readNote: string;
};

/** Each place is its own card: photo, name, and whether it is live or still on the plan. */
export function PlaceGallery({ slides, liveLabel, planLabel, readNote }: Props) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
      {slides.map((slide) => (
        <li key={slide.slug}>
          <Link
            href={`/stories/${slide.slug}`}
            className="place-card group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac"
          >
            <div className="media-ground relative aspect-[3/2] overflow-hidden">
              {slide.image ? (
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 768px) 36rem, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : null}
            </div>
            <div className="pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cognac">
                {slide.state === "live" ? liveLabel : planLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl leading-tight text-forest md:text-4xl">
                {slide.title}
              </h3>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-forest/70">
                {slide.cue}
              </p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-forest/55 group-hover:text-cognac">
                {readNote}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
