import Image from "next/image";

import type { XrayCase as Case, XrayView } from "@/content/procedure-guides";

function Panel({ kind, children }: { kind: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-copper">{kind}</p>
      {children}
    </div>
  );
}

function Views({ views }: { views: XrayView[] }) {
  const [main, ...rest] = views;
  return (
    <>
      <a href={main.src} target="_blank" rel="noopener" className="group relative block h-[24rem] overflow-hidden bg-black md:h-[28rem]">
        <Image src={main.src} alt={main.label} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute bottom-0 left-0 bg-ink/85 px-3 py-1.5 text-xs text-paper">{main.label}</span>
      </a>
      {rest.map((v) => (
        <a key={v.src} href={v.src} target="_blank" rel="noopener" className="group relative mt-2 block h-32 overflow-hidden bg-black">
          <Image src={v.src} alt={v.label} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-contain" />
          <span className="absolute bottom-0 left-0 bg-ink/85 px-3 py-1 text-xs text-paper">{v.label}</span>
        </a>
      ))}
    </>
  );
}

export function XrayCase({ c }: { c: Case }) {
  const cols = [c.render, c.before, c.after].filter(Boolean).length;
  const grid = cols === 3 ? "md:grid-cols-3" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-[minmax(0,26rem)]";
  return (
    <figure className="reveal">
      <h3 className="font-serif text-2xl md:text-3xl">{c.title}</h3>
      <div className={`mt-5 grid gap-4 ${grid}`}>
        {c.render && (
          <Panel kind="3D illustration">
            <div className="relative h-[24rem] overflow-hidden bg-[#cfe0ee] md:h-[28rem]">
              <Image src={c.render} alt={`3D illustration: ${c.title}`} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
            </div>
          </Panel>
        )}
        {c.before && <Panel kind="Before"><Views views={c.before} /></Panel>}
        {c.after && <Panel kind="After"><Views views={c.after} /></Panel>}
      </div>
      <figcaption className="mt-4 max-w-[70ch] text-[0.9375rem] leading-relaxed text-slate">{c.caption}</figcaption>
    </figure>
  );
}
