"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";


export interface ExplorerItem {
  slug: string;
  title: string;
  summary?: string | null;
  alt: string;
  src: string;
}

/** Homepage "explore the implant" section: pick a procedure, see before and after X-rays. */
export function ImplantExplorer({ items }: { items: ExplorerItem[] }) {
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const item = items[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className="relative lg:col-span-7">
        <div className="relative aspect-[4/3] overflow-hidden shadow-[0_40px_80px_-40px_rgba(14,26,43,0.6)]">
          {items.map((it, i) => (
            <Image key={it.slug} src={it.src} alt={i === active ? it.alt : ""} aria-hidden={i !== active} fill sizes="(min-width: 1024px) 640px, 100vw" className={`object-cover transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`} />
          ))}
        </div>
      </div>
      <div className="lg:col-span-5">
        <ul role="tablist" aria-label="Procedures" className="divide-y divide-rule border-y border-rule">
          {items.map((it, i) => (
            <li key={it.slug} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className={`font-serif text-2xl leading-tight transition-colors ${i === active ? "text-copper-dark" : "text-ink group-hover:text-copper-dark"}`}>{it.title}</span>
                <span aria-hidden className={`h-px bg-copper transition-all duration-500 ${i === active ? "w-10" : "w-0 group-hover:w-5"}`} />
              </button>
            </li>
          ))}
        </ul>
        <div role="tabpanel" className="mt-8 min-h-[7rem]" aria-live="polite">
          {item.summary && <p className="text-lg leading-relaxed text-slate">{item.summary}</p>}
          <Link href={`/care/${item.slug}`} className="mt-5 inline-block text-sm font-medium text-copper-dark">
            Learn about {item.title.toLowerCase().startsWith("technology") ? "this procedure" : item.title} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
