"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FRAMES = 36;

/**
 * 360° implant viewer: pre-rendered turntable frames. Drag (or use the arrow
 * keys) to rotate; turns slowly on its own while on screen unless the visitor
 * prefers reduced motion.
 */
export function ImplantSpinner({ slug, alt, className = "", autoRotate = true }: { slug: string; alt: string; className?: string; autoRotate?: boolean }) {
  const [frame, setFrame] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; f: number } | null>(null);
  const visible = useRef(false);
  const src = useCallback((i: number) => `/spin/${slug}/${String(i).padStart(2, "0")}.webp`, [slug]);

  // Preload all frames once the viewer is near the viewport.
  useEffect(() => {
    setLoaded(false);
    setFrame(0);
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        visible.current = entries[0].isIntersecting;
        if (!entries[0].isIntersecting || cancelled) return;
        let done = 0;
        for (let i = 0; i < FRAMES; i++) {
          const img = new window.Image();
          img.onload = img.onerror = () => {
            if (++done === FRAMES && !cancelled) setLoaded(true);
          };
          img.src = src(i);
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [src]);

  // Gentle auto-rotation until the visitor takes over.
  useEffect(() => {
    if (!autoRotate || !loaded || interacted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (visible.current) setFrame((f) => (f + 1) % FRAMES);
    }, 110);
    return () => window.clearInterval(id);
  }, [autoRotate, loaded, interacted]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, f: frame };
    setInteracted(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const w = ref.current?.clientWidth || 400;
    const delta = Math.round(((e.clientX - drag.current.x) / w) * FRAMES * 1.2);
    setFrame((((drag.current.f - delta) % FRAMES) + FRAMES) % FRAMES);
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      setInteracted(true);
      setFrame((f) => (f + (e.key === "ArrowRight" ? 1 : FRAMES - 1)) % FRAMES);
    }
  };

  return (
    <div className={className}>
      <div
        ref={ref}
        role="img"
        aria-label={`${alt}. Drag or use the arrow keys to rotate.`}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        className="relative aspect-[4/3] cursor-grab touch-pan-y select-none outline-none focus-visible:ring-2 focus-visible:ring-copper active:cursor-grabbing"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src(frame)} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
      </div>
      <p className="mt-2 flex items-center justify-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-slate">
        <span aria-hidden className="inline-block">⟲</span> Drag to rotate 360°
      </p>
    </div>
  );
}
