"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export interface SlidePhoto {
  src: string;
  alt: string;
  caption?: string;
  /** CSS object-position, e.g. "50% 30%". */
  position?: string;
}

/**
 * Cross-fading photo slideshow. Advances every few seconds, pauses on hover
 * or keyboard focus, and stays still for visitors who prefer reduced motion.
 */
export function PhotoSlideshow({
  photos,
  label,
  interval = 5000,
  className = "",
  aspect = "aspect-[3/2]",
  preloadFirst = false,
}: {
  photos: SlidePhoto[];
  label: string;
  interval?: number;
  className?: string;
  aspect?: string;
  preloadFirst?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduced || photos.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % photos.length), interval);
    return () => window.clearTimeout(id);
  }, [index, paused, reduced, photos.length, interval]);

  if (!photos.length) return null;
  const current = photos[index];

  return (
    <figure
      className={className}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className={`relative overflow-hidden bg-ink-line ${aspect}`}>
        {photos.map((p, i) => (
          <Image
            key={p.src}
            src={p.src}
            alt={i === index ? p.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            preload={preloadFirst && i === 0}
            loading={i === 0 ? undefined : "lazy"}
            className={`object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
            style={{ objectPosition: p.position || "50% 50%" }}
          />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <figcaption className="min-h-[1.25rem] text-sm text-paper-text/70" aria-live={paused ? "polite" : "off"}>
          {current.caption}
        </figcaption>
        {photos.length > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-copper-light" : "w-1.5 bg-paper-text/35 hover:bg-paper-text/60"}`}
              />
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}
