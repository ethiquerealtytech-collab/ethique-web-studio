import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { V2Copy } from "@/data/v2Copy";

type Props = {
  copy: V2Copy;
  enquire: string;
};

export function VisionBanner({ copy, enquire }: Props) {
  return (
    <section id="vision" className="vision-band">
      <Image
        src="/v2/dholera-vision-aerial.webp"
        alt={copy.visionAlt}
        fill
        sizes="100vw"
        quality={90}
        className="object-cover object-center"
      />
      <div className="vision-scrim" aria-hidden />
      <div className="section-wrap relative z-10 flex min-h-[72vh] flex-col justify-end py-16 md:py-20">
        <Reveal variant="rise">
          <p className="chapter-mark !text-cognac-soft">{copy.visionMark}</p>
          <h2 className="section-title section-title-lg max-w-3xl text-cream">{copy.visionTitle}</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/85">{copy.visionLead}</p>
          <a href="#enquire" className="btn-cta mt-8 w-fit">
            {enquire}
          </a>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/70">
            {copy.visionNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
