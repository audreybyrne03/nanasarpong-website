"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export interface SlidePhoto {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "50% 30%". */
  position?: string;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Slideshow state: advances when the active progress bar finishes its animation. */
export function useSlides(count: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  return { index, setIndex, paused: paused || reduced, userPaused: paused, setPaused, reduced, next, prev };
}

/** Full-bleed photo layer with slow "Ken Burns" drift and cross-fades. */
export function KenBurnsLayer({ photos, index, sizes = "100vw", preloadFirst = false, className = "", decorative = false }: { photos: SlidePhoto[]; index: number; sizes?: string; preloadFirst?: boolean; className?: string; decorative?: boolean }) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      {photos.map((p, i) => (
        <div
          key={p.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={p.src}
            alt={!decorative && i === index ? p.alt : ""}
            fill
            sizes={sizes}
            preload={preloadFirst && i === 0}
            loading={i === 0 ? undefined : "eager"}
            className={`kenburns object-cover ${i % 2 ? "kenburns-alt" : ""}`}
            style={{ objectPosition: p.position || "50% 50%" }}
          />
        </div>
      ))}
    </div>
  );
}

/** Caption, segmented progress bars, arrows and a pause button. */
export function SlideControls({
  photos,
  state,
  interval = 6500,
  tone = "light",
}: {
  photos: SlidePhoto[];
  state: ReturnType<typeof useSlides>;
  interval?: number;
  tone?: "light" | "dark";
}) {
  const { index, setIndex, paused, userPaused, setPaused, reduced, next, prev } = state;
  if (photos.length < 2) return null;
  const muted = tone === "light" ? "text-paper-text/75" : "text-slate";
  const track = tone === "light" ? "bg-paper/25" : "bg-ink/15";
  const btn = tone === "light" ? "border-paper/30 text-paper hover:border-copper-light hover:text-copper-light" : "border-ink/25 text-ink hover:border-copper hover:text-copper-dark";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2" role="group" aria-label="Choose photo">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Photo ${i + 1} of ${photos.length}${p.caption ? `: ${p.caption}` : ""}`}
            aria-current={i === index ? "true" : undefined}
            className={`group relative h-6 flex-1 cursor-pointer`}
          >
            <span className={`absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden ${track}`}>
              {i < index && <span className="absolute inset-0 bg-copper-light" />}
              {i === index && (
                <span
                  key={`${index}-${reduced}`}
                  className="slide-progress absolute inset-0 origin-left bg-copper-light"
                  style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running", ...(reduced ? { animation: "none" } : {}) }}
                  onAnimationEnd={next}
                />
              )}
            </span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-4">
        <p className={`min-h-[1.25rem] text-sm ${muted}`} aria-live="polite">
          <span className="tabular-nums">{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          {photos[index].caption && <span className="ml-3">{photos[index].caption}</span>}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={prev} aria-label="Previous photo" className={`grid h-9 w-9 place-items-center border transition-colors ${btn}`}>
            <span aria-hidden>←</span>
          </button>
          {!reduced && (
            <button type="button" onClick={() => setPaused(!userPaused)} aria-label={userPaused ? "Play slideshow" : "Pause slideshow"} className={`grid h-9 w-9 place-items-center border text-xs transition-colors ${btn}`}>
              <span aria-hidden>{userPaused ? "▶" : "❚❚"}</span>
            </button>
          )}
          <button type="button" onClick={next} aria-label="Next photo" className={`grid h-9 w-9 place-items-center border transition-colors ${btn}`}>
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Cinematic page header: the title sits on a solid panel and the photos fill
 * the other side, so the subject of each photo is never covered by text.
 * Each photo's `position` keeps Dr. Sarpong in frame.
 */
export function ImmersiveHero({
  photos,
  label,
  eyebrow,
  title,
  intro,
  children,
}: {
  photos: SlidePhoto[];
  label: string;
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const state = useSlides(photos.length);
  return (
    <section aria-roledescription="carousel" aria-label={label} className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="grid lg:min-h-[min(86svh,880px)] lg:grid-cols-12">
        <div className="relative order-1 h-[62svh] min-h-[340px] lg:order-2 lg:col-span-7 lg:h-auto">
          <KenBurnsLayer photos={photos} index={state.index} sizes="(min-width: 1024px) 60vw, 100vw" preloadFirst />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent" />
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-1/5 bg-gradient-to-r from-ink to-transparent lg:block" />
          <div className="hero-after absolute inset-x-0 bottom-0 px-6 pb-6 md:px-10 lg:pl-14">
            <SlideControls photos={photos} state={state} />
          </div>
        </div>
        <div className="order-2 flex items-end px-6 pb-12 pt-10 md:px-10 lg:order-1 lg:col-span-5 lg:pb-16 lg:pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] lg:pr-10 lg:pt-28">
          <div>
            {eyebrow && <p className="eyebrow hero-after text-copper-light">{eyebrow}</p>}
            <div className="hero-rule mt-5 h-px w-24 bg-copper" aria-hidden />
            <h1 className="mt-8 max-w-[14ch] text-5xl leading-[1.02] md:text-6xl xl:text-7xl">
              {title.split(" ").map((w, i) => (
                <span key={i} className="hero-word pr-[0.22em]" style={{ ["--line" as string]: i }}>{w}</span>
              ))}
            </h1>
            {intro && <div className="hero-after mt-6 max-w-[48ch] text-lg leading-relaxed text-paper-text/90">{intro}</div>}
            {children && <div className="hero-after">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Background slideshow for the homepage hero (no controls, very subtle). */
export function AmbientSlides({ photos, className = "" }: { photos: SlidePhoto[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced || photos.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % photos.length), 7000);
    return () => window.clearInterval(id);
  }, [reduced, photos.length]);
  return <KenBurnsLayer photos={photos} index={index} className={className} decorative />;
}
