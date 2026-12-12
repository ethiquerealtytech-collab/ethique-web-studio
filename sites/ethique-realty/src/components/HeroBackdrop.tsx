"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroMediaSlides } from "@/data/heroMedia";

gsap.registerPlugin(useGSAP);

const CROSSFADE_S = 0.85;

/** Soft pan/zoom paths for stills. Applied to inner media, not the fade layer. */
const KEN_BURNS = [
  { from: { scale: 1.08, xPercent: -2.5, yPercent: 1.5 }, to: { scale: 1.16, xPercent: 2, yPercent: -1.5 } },
  { from: { scale: 1.12, xPercent: 2, yPercent: -2 }, to: { scale: 1.06, xPercent: -2, yPercent: 1 } },
  { from: { scale: 1.06, xPercent: 0, yPercent: 2 }, to: { scale: 1.14, xPercent: 2.5, yPercent: -1 } },
  { from: { scale: 1.14, xPercent: -1.5, yPercent: -1 }, to: { scale: 1.08, xPercent: 1.5, yPercent: 2 } },
] as const;

type Props = {
  pauseLabel: string;
  playLabel: string;
};

/** Full-bleed hero: the Dholera ground film, muted, looping when it is the only slide. */
export function HeroBackdrop({ pauseLabel, playLabel }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const filmPaused = paused === null ? reduced : paused;

  const toggleFilm = () => {
    const root = rootRef.current;
    const video = root?.querySelector("video");
    if (!video) return;
    if (video.paused) {
      const play = video.play();
      setPaused(false);
      if (play && typeof play.catch === "function") {
        play.catch(() => setPaused(true));
      }
      return;
    }
    video.pause();
    root?.querySelectorAll("[data-hero-media]").forEach((el) => {
      gsap.killTweensOf(el);
    });
    setPaused(true);
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const layers = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-hero-layer]"),
      );
      if (!layers.length) return;

      const media = layers.map(
        (layer) =>
          layer.querySelector("[data-hero-media]") as HTMLElement | null,
      );
      const videos = layers.map(
        (layer) => layer.querySelector("video") as HTMLVideoElement | null,
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(layers, { autoAlpha: 0 });
        gsap.set(layers[0], { autoAlpha: 1 });
        gsap.set(media, { clearProps: "transform" });
        videos.forEach((v) => {
          v?.pause();
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(layers, { autoAlpha: 0 });
        gsap.set(layers[0], { autoAlpha: 1 });
        gsap.set(media, { scale: 1.08, xPercent: 0, yPercent: 0 });

        let index = 0;
        let timer: ReturnType<typeof setTimeout> | null = null;
        let cancelled = false;
        let transitioning = false;
        let burnIndex = 0;

        const clearTimer = () => {
          if (timer) {
            clearTimeout(timer);
            timer = null;
          }
        };

        const scheduleAdvance = (ms: number) => {
          clearTimer();
          timer = setTimeout(() => {
            goTo((index + 1) % layers.length);
          }, ms);
        };

        const stopVideo = (i: number) => {
          const video = videos[i];
          if (!video) return;
          video.pause();
          try {
            video.currentTime = 0;
          } catch {
            /* ignore seek before metadata */
          }
        };

        const killMediaMotion = (i: number) => {
          const el = media[i];
          if (el) gsap.killTweensOf(el);
        };

        const startKenBurns = (i: number, durationMs: number) => {
          const el = media[i];
          if (!el) return;
          const path = KEN_BURNS[burnIndex % KEN_BURNS.length];
          burnIndex += 1;
          gsap.killTweensOf(el);
          gsap.set(el, { ...path.from, force3D: true });
          gsap.to(el, {
            ...path.to,
            duration: Math.max(durationMs / 1000, CROSSFADE_S + 1.2),
            ease: "none",
            force3D: true,
          });
        };

        const playActiveVideo = (i: number) => {
          const video = videos[i];
          const slide = heroMediaSlides[i];
          if (!video || slide.type !== "video") {
            scheduleAdvance(slide.type === "image" ? slide.durationMs : 5000);
            return;
          }

          const safetyMs = Math.max(
            slide.durationMs,
            Number.isFinite(video.duration) && video.duration > 0
              ? video.duration * 1000 + 800
              : slide.durationMs,
          );
          scheduleAdvance(safetyMs);
          startKenBurns(i, safetyMs);

          const start = () => {
            if (cancelled || i !== index || transitioning) return;
            const play = video.play();
            if (play && typeof play.catch === "function") {
              play.catch(() => {
                /* safety timer already scheduled */
              });
            }
          };

          if (video.readyState >= 2) {
            start();
          } else {
            const onReady = () => {
              video.removeEventListener("canplay", onReady);
              start();
            };
            video.addEventListener("canplay", onReady);
            video.load();
          }
        };

        const goTo = (next: number) => {
          if (cancelled || transitioning) return;
          const prev = index;
          if (next === prev) return;

          transitioning = true;
          clearTimer();
          killMediaMotion(prev);
          index = next;

          const incoming = layers[next];
          const outgoing = layers[prev];
          const slide = heroMediaSlides[next];

          // Opacity-only crossfade on layers. Motion lives on inner media.
          gsap.killTweensOf([incoming, outgoing]);
          gsap.set(incoming, { autoAlpha: 0 });

          if (slide.type === "image") {
            startKenBurns(next, slide.durationMs);
            // Dwell after the crossfade so stills read for ~2-3s
            scheduleAdvance(slide.durationMs + CROSSFADE_S * 1000);
          }

          gsap
            .timeline({
              defaults: { ease: "sine.inOut", duration: CROSSFADE_S },
              onComplete: () => {
                transitioning = false;
                if (cancelled) return;
                // Reset the outgoing clip only once it is hidden, so it does not jump to frame 0 mid-fade.
                stopVideo(prev);
                if (slide.type === "video") {
                  playActiveVideo(next);
                }
              },
            })
            .to(outgoing, { autoAlpha: 0 }, 0)
            .to(incoming, { autoAlpha: 1 }, 0);
        };

        const onVideoEnded = (i: number) => () => {
          if (cancelled || transitioning || i !== index) return;
          clearTimer();
          goTo((index + 1) % layers.length);
        };

        const endedHandlers = videos.map((video, i) => {
          if (!video) return null;
          const handler = onVideoEnded(i);
          video.addEventListener("ended", handler);
          return handler;
        });

        const first = heroMediaSlides[0];
        if (first.type === "video") {
          playActiveVideo(0);
        } else {
          startKenBurns(0, first.durationMs);
          scheduleAdvance(first.durationMs);
        }

        return () => {
          cancelled = true;
          transitioning = false;
          clearTimer();
          endedHandlers.forEach((handler, i) => {
            const video = videos[i];
            if (video && handler) video.removeEventListener("ended", handler);
          });
          videos.forEach((v) => v?.pause());
          gsap.killTweensOf([...layers, ...media.filter(Boolean)]);
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div className="absolute inset-0">
    <div ref={rootRef} className="absolute inset-0" aria-hidden>
      {heroMediaSlides.map((slide, i) => (
        <div
          key={slide.src}
          data-hero-layer
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: i === 0 ? 1 : 0 }}
        >
          <div
            data-hero-media
            className="absolute inset-[-6%]"
          >
            {slide.type === "image" ? (
              <Image
                src={slide.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            ) : (
              <video
                className="absolute inset-0 h-full w-full object-cover object-center"
                poster={slide.poster}
                muted
                playsInline
                loop={heroMediaSlides.length === 1}
                preload="metadata"
                tabIndex={-1}
              >
                {slide.srcMobile ? (
                  <source
                    src={slide.srcMobile}
                    type="video/mp4"
                    media="(max-width: 767px)"
                  />
                ) : null}
                {slide.srcWebm ? (
                  <source src={slide.srcWebm} type="video/webm" />
                ) : null}
                <source src={slide.src} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(11,35,25,0.78)_0%,rgba(11,35,25,0.46)_18%,transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(115deg,rgba(11,35,25,0.5)_0%,rgba(15,51,38,0.22)_48%,rgba(15,51,38,0.08)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(11,35,25,0.86)_0%,rgba(11,35,25,0.55)_34%,rgba(11,35,25,0.16)_62%,transparent_78%)]" />
    </div>
    <button
      type="button"
      className="hero-film-btn"
      aria-pressed={filmPaused}
      onClick={toggleFilm}
    >
      {filmPaused ? playLabel : pauseLabel}
    </button>
    </div>
  );
}
