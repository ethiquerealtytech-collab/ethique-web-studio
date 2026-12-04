"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { heroMediaSlides } from "@/data/heroMedia";

gsap.registerPlugin(useGSAP);

/** Full-bleed hero media: place stills + muted Gujarat aerial clips. */
export function HeroBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const layers = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-hero-layer]"),
      );
      if (!layers.length) return;

      const videos = layers.map(
        (layer) => layer.querySelector("video") as HTMLVideoElement | null,
      );

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(layers, { autoAlpha: 0, scale: 1 });
        gsap.set(layers[0], { autoAlpha: 1 });
        videos.forEach((v) => {
          v?.pause();
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(layers, { autoAlpha: 0, scale: 1.04 });
        gsap.set(layers[0], { autoAlpha: 1, scale: 1 });

        let index = 0;
        let timer: ReturnType<typeof setTimeout> | null = null;
        let cancelled = false;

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

        const clearTimer = () => {
          if (timer) {
            clearTimeout(timer);
            timer = null;
          }
        };

        const goTo = (next: number) => {
          if (cancelled) return;
          const prev = index;
          if (next === prev) return;

          stopVideo(prev);
          index = next;

          const incoming = layers[next];
          const outgoing = layers[prev];
          const slide = heroMediaSlides[next];

          gsap.killTweensOf([incoming, outgoing]);
          gsap.set(incoming, { autoAlpha: 0, scale: 1.05 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            onComplete: () => {
              if (cancelled) return;
              if (slide.type === "video") {
                const video = videos[next];
                if (!video) {
                  scheduleAdvance(5200);
                  return;
                }
                const play = video.play();
                if (play && typeof play.catch === "function") {
                  play.catch(() => scheduleAdvance(5200));
                }
              } else {
                scheduleAdvance(slide.durationMs);
              }
            },
          });

          tl.to(
            outgoing,
            { autoAlpha: 0, scale: 1.08, duration: 1.35 },
            0,
          ).to(
            incoming,
            { autoAlpha: 1, scale: 1, duration: 1.35 },
            0,
          );

          if (slide.type === "image") {
            gsap.to(incoming, {
              scale: 1.06,
              duration: Math.max(slide.durationMs / 1000, 4),
              ease: "none",
              overwrite: "auto",
            });
          }
        };

        const scheduleAdvance = (ms: number) => {
          clearTimer();
          timer = setTimeout(() => {
            goTo((index + 1) % layers.length);
          }, ms);
        };

        const onVideoEnded = (i: number) => () => {
          if (cancelled || i !== index) return;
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
          const video = videos[0];
          video?.play().catch(() => scheduleAdvance(5200));
        } else {
          gsap.to(layers[0], {
            scale: 1.06,
            duration: Math.max(first.durationMs / 1000, 4),
            ease: "none",
          });
          scheduleAdvance(first.durationMs);
        }

        return () => {
          cancelled = true;
          clearTimer();
          endedHandlers.forEach((handler, i) => {
            const video = videos[i];
            if (video && handler) video.removeEventListener("ended", handler);
          });
          videos.forEach((v) => v?.pause());
        };
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="absolute inset-0" aria-hidden>
      {heroMediaSlides.map((slide, i) => (
        <div
          key={slide.src}
          data-hero-layer
          className="absolute inset-0 overflow-hidden"
          style={{ opacity: i === 0 ? 1 : 0 }}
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
              src={slide.src}
              poster={slide.poster}
              muted
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              tabIndex={-1}
            />
          )}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(115deg,rgba(11,35,25,0.72)_0%,rgba(15,51,38,0.42)_42%,rgba(15,51,38,0.2)_72%,rgba(107,74,47,0.22)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(11,35,25,0.55)_0%,transparent_44%)]" />
    </div>
  );
}
