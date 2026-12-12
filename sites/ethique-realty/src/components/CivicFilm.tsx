"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Reveal } from "@/components/Reveal";
import type { V2Copy } from "@/data/v2Copy";
import { civicChapters } from "@/data/v2Media";

const FILM = "/v2/dholera-civic-clean.mp4";

type Props = {
  copy: V2Copy;
  playLabel: string;
  pauseLabel: string;
};

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function chapterIndex(time: number) {
  let index = 0;
  for (let i = 0; i < civicChapters.length; i += 1) {
    if (time + 0.02 >= civicChapters[i].at) index = i;
  }
  return index;
}

export function CivicFilm({ copy, playLabel, pauseLabel }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const userPaused = useRef(false);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    video.muted = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) {
          video.pause();
          return;
        }
        if (userPaused.current) return;
        const play = video.play();
        if (play && typeof play.then === "function") {
          play.then(() => setPlaying(true)).catch(() => setPlaying(false));
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    const row = rowRef.current;
    const pill = row?.querySelector<HTMLElement>(`[data-chapter="${active}"]`);
    if (!row || !pill) return;
    const left = pill.offsetLeft - row.clientWidth / 2 + pill.clientWidth / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  const syncTime = () => {
    const time = videoRef.current?.currentTime ?? 0;
    const next = chapterIndex(time);
    setActive((prev) => (prev === next ? prev : next));
  };

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      const play = video.play();
      setPlaying(true);
      if (play && typeof play.catch === "function") {
        play.catch(() => setPlaying(false));
      }
      return;
    }
    userPaused.current = true;
    video.pause();
    setPlaying(false);
  };

  const jump = (at: number, index: number) => {
    const video = videoRef.current;
    if (!video) return;
    userPaused.current = false;
    setActive(index);
    if (video.readyState < 1) {
      pendingSeek.current = at;
      video.load();
    } else {
      video.currentTime = at;
    }
    const play = video.play();
    setPlaying(true);
    if (play && typeof play.catch === "function") {
      play.catch(() => setPlaying(false));
    }
  };

  return (
    <section id="civic" className="section bg-forest text-cream">
      <div className="section-wrap">
        <Reveal variant="soft-blur">
          <p className="chapter-mark !text-cognac-soft">{copy.civicMark}</p>
          <h2 className="section-title max-w-3xl">{copy.civicTitle}</h2>
          <p className="mt-5 max-w-2xl text-cream/70">{copy.civicLead}</p>
        </Reveal>

        <div className="civic-frame mt-10">
          <video
            ref={videoRef}
            className="civic-video"
            src={FILM}
            muted
            playsInline
            loop
            preload="metadata"
            onTimeUpdate={syncTime}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onLoadedMetadata={() => {
              const video = videoRef.current;
              const at = pendingSeek.current;
              if (!video || at == null) return;
              video.currentTime = at;
              pendingSeek.current = null;
            }}
          />
          <button
            type="button"
            className="civic-toggle"
            aria-pressed={playing}
            onClick={toggle}
          >
            {playing ? pauseLabel : playLabel}
          </button>
        </div>

        <div ref={rowRef} className="civic-pills" role="group" aria-label={copy.civicTitle}>
          {civicChapters.map((chapter, index) => (
            <button
              key={chapter.at}
              type="button"
              data-chapter={index}
              aria-current={active === index ? "true" : undefined}
              className={`civic-pill${active === index ? " is-on" : ""}`}
              onClick={() => jump(chapter.at, index)}
            >
              <span className="civic-pill-time">{chapter.clock}</span>
              <span>{chapter.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
