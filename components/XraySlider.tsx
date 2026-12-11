"use client";

import Image from "next/image";
import { useId, useState } from "react";

/** Before/after X-ray comparison: drag the handle (or use the slider) to reveal. */
export function XraySlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  caption,
  note,
}: {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  caption?: string;
  note?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 && e.type !== "pointerdown") return;
    const r = e.currentTarget.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <figure className="reveal">
      <div
        className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-black"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag(e); }}
        onPointerMove={drag}
      >
        <Image src={after} alt={afterLabel} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={beforeLabel} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover" draggable={false} />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-copper-light" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-copper-light bg-ink/80 text-sm text-copper-light">⇆</span>
        </div>
        <span className="pointer-events-none absolute left-3 top-3 bg-ink/80 px-2 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-paper">{beforeLabel}</span>
        <span className="pointer-events-none absolute right-3 top-3 bg-copper px-2 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-paper">{afterLabel}</span>
      </div>
      <label htmlFor={id} className="sr-only">Compare {beforeLabel} and {afterLabel}</label>
      <input id={id} type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))} className="mt-3 w-full accent-[#b06a35]" />
      {caption && <figcaption className="mt-2 text-sm leading-relaxed text-slate">{caption}</figcaption>}
      {note && <p className="mt-1 text-xs text-slate/80">{note}</p>}
    </figure>
  );
}
