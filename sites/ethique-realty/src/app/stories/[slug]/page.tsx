import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SkipToContent } from "@/components/SkipToContent";
import { getStory, stories } from "@/data/stories";
import { placeSlides } from "@/data/places";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};

  const url = `${siteConfig.url}/stories/${story.slug}`;
  const title = `${story.title} | Dholera corridor note`;
  const description = story.excerpt;

  return {
    title: {
      absolute: `${story.title} | Ethique Realty`,
    },
    description,
    alternates: {
      canonical: `/stories/${story.slug}`,
    },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      images: [
        {
          url: story.image,
          width: 1200,
          height: 630,
          alt: story.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [story.image],
    },
  };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const paragraphs = story.body.split("\n\n").filter(Boolean);
  const related = placeSlides
    .flatMap((p) => {
      const next = getStory(p.slug);
      return next && next.slug !== story.slug ? [next] : [];
    })
    .slice(0, 6);

  const pageUrl = `${siteConfig.url}/stories/${story.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: story.title,
        description: story.excerpt,
        image: `${siteConfig.url}${story.image}`,
        mainEntityOfPage: pageUrl,
        author: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}${siteConfig.logo}`,
          },
        },
        about: {
          "@type": "Place",
          name: siteConfig.areaServed,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Corridor notes",
            item: `${siteConfig.url}/#places`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: story.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <SkipToContent />
      <header className="border-b border-cream/10 bg-forest">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5 md:h-20 md:px-8">
          <Link href="/" className="relative h-9 w-32 md:h-10 md:w-40">
            <Image
              src="/logo-dark.png"
              alt="Ethique Realty - Dholera land advisory"
              fill
              className="object-contain object-left"
              priority
            />
          </Link>
          <Link
            href="/#places"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/70 hover:text-cognac-soft"
          >
            All places
          </Link>
        </div>
      </header>

      <article id="main" className="bg-cream text-ink">
        <div className="relative h-[42vh] min-h-[260px] w-full overflow-hidden bg-forest md:h-[48vh]">
          <Image
            src={story.image}
            alt={`${story.title} in the Dholera corridor`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl px-5 pb-10 md:px-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cognac-soft">
              Corridor note
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-cream md:text-5xl">
              {story.title}
            </h1>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <p className="text-lg leading-relaxed text-forest/75">{story.excerpt}</p>
          <div className="gold-rule my-10 max-w-xs" />
          <div className="space-y-6 text-[17px] leading-relaxed text-forest/85">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>

          <div className="mt-16 border-t border-forest/15 pt-10">
            <p className="font-display text-2xl text-forest">
              Want to walk this context on ground?
            </p>
            <p className="mt-3 max-w-xl text-forest/70">
              Ask for a site visit. We keep the talk plain - papers, access roads,
              and what is actually active near your shortlist.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#enquire"
                className="bg-cognac px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase transition hover:bg-cognac-soft"
              >
                Enquire
              </Link>
              <a
                href="https://wa.me/918595111222"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-forest/30 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-forest uppercase transition hover:border-cognac hover:text-cognac"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-forest/45">
                More corridor notes
              </p>
              <ul className="mt-4 space-y-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/stories/${s.slug}`}
                      className="text-forest/80 underline-offset-4 hover:text-cognac hover:underline"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </>
  );
}
