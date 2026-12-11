import Image from "next/image";

import { SmartLink } from "./SmartLink";

export interface StoryPanel {
  eyebrow: string;
  title: string;
  text?: string | null;
  quote?: { text: string; by: string } | null;
  link?: { href: string; label: string };
  /** "full": photo fills the panel; "split": framed photo(s) beside the text. */
  layout: "full" | "split";
  photos: { src: string; alt: string; position?: string }[];
  tone?: "ink" | "paper";
  /** For full-photo panels: which side the text sits on (away from Dr. Sarpong). */
  align?: "left" | "right";
}

/**
 * Full-screen panels that pin as you scroll, each new one sliding up over the
 * last, like a stack of photographs being dealt onto the table.
 */
export function StoryPanels({ panels, label }: { panels: StoryPanel[]; label: string }) {
  return (
    <section aria-label={label} className="relative">
      {panels.map((p, i) => {
        const ink = p.tone !== "paper";
        const count = `${String(i + 1).padStart(2, "0")} / ${String(panels.length).padStart(2, "0")}`;
        const text = (
          <div className="reveal">
            <p className={`eyebrow ${ink ? "text-copper-light" : "text-copper-dark"}`}>
              <span className="mr-4 tabular-nums opacity-80">{count}</span>
              {p.eyebrow}
            </p>
            <h2 className="mt-6 max-w-[16ch] text-4xl leading-[1.04] md:text-6xl">{p.title}</h2>
            {p.text && <p className={`mt-6 max-w-[48ch] text-lg leading-relaxed ${ink ? "text-paper-text/85" : "text-slate"}`}>{p.text}</p>}
            {p.quote && (
              <figure className={`mt-8 max-w-[46ch] border-l-2 pl-5 ${ink ? "border-copper-light" : "border-copper"}`}>
                <blockquote className="font-serif text-xl leading-snug md:text-2xl">“{p.quote.text}”</blockquote>
                <figcaption className={`mt-3 text-sm ${ink ? "text-paper-text/70" : "text-slate"}`}>{p.quote.by}</figcaption>
              </figure>
            )}
            {p.link && (
              <SmartLink href={p.link.href} className={`btn mt-9 ${ink ? "btn-ghost-light" : "btn-ink"}`}>
                {p.link.label} <span aria-hidden>→</span>
              </SmartLink>
            )}
          </div>
        );
        return (
          <div
            key={p.title}
            className={`sticky top-0 isolate flex min-h-[100svh] items-center overflow-hidden shadow-[0_-30px_70px_-25px_rgba(0,0,0,0.55)] ${ink ? "bg-ink text-paper" : "bg-paper-deep text-ink"}`}
          >
            {p.layout === "full" ? (
              <>
                <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes="100vw" className="kenburns object-cover" style={{ objectPosition: p.photos[0].position || "50% 50%" }} />
                <div aria-hidden className={`absolute inset-0 ${p.align === "right" ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-ink/95 via-ink/60 to-transparent`} />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                <div className={`relative mx-auto flex w-full max-w-6xl px-6 py-24 md:px-10 ${p.align === "right" ? "justify-end" : ""}`}><div className="max-w-[36rem]">{text}</div></div>
              </>
            ) : (
              <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 ? "lg:order-2" : ""}>{text}</div>
                <div className={`reveal relative ${i % 2 ? "lg:order-1" : ""}`}>
                  {p.photos.length === 1 ? (
                    <div className="relative mx-auto aspect-square max-w-[30rem] overflow-hidden">
                      <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes="(min-width: 1024px) 480px, 90vw" className="kenburns object-cover" style={{ objectPosition: p.photos[0].position || "50% 50%" }} />
                      <div aria-hidden className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                    </div>
                  ) : (
                    <div className="relative mx-auto h-[26rem] max-w-[34rem] sm:h-[32rem]">
                      {p.photos.slice(0, 3).map((ph, k) => (
                        <div
                          key={ph.src}
                          className={`absolute w-[58%] overflow-hidden border-[6px] border-white bg-white shadow-[0_25px_50px_-20px_rgba(14,26,43,0.45)] transition-transform duration-500 hover:z-10 hover:scale-[1.03] ${
                            k === 0 ? "left-0 top-6 -rotate-[5deg]" : k === 1 ? "left-[21%] top-0 z-[1] rotate-[2deg]" : "right-0 top-12 rotate-[6deg]"
                          }`}
                        >
                          <div className="relative aspect-[3/4]">
                            <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 300px, 55vw" className="object-cover" style={{ objectPosition: ph.position || "50% 30%" }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
