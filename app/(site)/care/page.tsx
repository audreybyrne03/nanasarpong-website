import Image from "next/image";
import Link from "next/link";

import { PhotoBand } from "@/components/PhotoBand";
import { RichText } from "@/components/RichText";
import { Stars } from "@/components/Reviews";
import { SmartLink } from "@/components/SmartLink";
import { careExtras, studyUrl } from "@/content/care-extras";
import { procedureGuides } from "@/content/procedure-guides";
import { carePhoto } from "@/content/gallery";
import { bookingLink } from "@/lib/booking";
import { sectionMetadata } from "@/lib/pageMeta";
import { clean, PROCEDURE_CATEGORY_LABELS, telHref } from "@/lib/site";
import { getProcedures, getSettings } from "@/sanity/lib/data";

export const generateMetadata = sectionMetadata("carePage", "Hip & Knee Care", "/care");

export default async function CarePage() {
  const [settings, procedures] = await Promise.all([getSettings(), getProcedures()]);
  const page = settings.carePage;
  const booking = bookingLink(settings);
  const order = Object.keys(PROCEDURE_CATEGORY_LABELS);
  const sorted = [...procedures].sort((a, b) => {
    const ia = order.indexOf(clean(a.category) ?? ""), ib = order.indexOf(clean(b.category) ?? "");
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  const reviews = settings.reviews;
  const phone = settings.appointments?.phone;

  return (
    <>
      {/* Hero ------------------------------------------------------------ */}
      <header className="relative isolate overflow-hidden bg-ink text-paper">
        <div aria-hidden className="absolute -right-40 top-10 -z-10 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(222,168,123,0.16),transparent)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 md:px-10 md:pb-28 md:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow hero-after text-copper-light">Hip &amp; Knee Arthritis</p>
            <div className="hero-rule mt-5 h-px w-24 bg-copper" aria-hidden />
            <h1 className="mt-8 text-5xl leading-[1.02] md:text-7xl">
              {(page?.title || "Hip & Knee Care").split(" ").map((w, i) => (
                <span key={i} className="hero-word pr-[0.22em]" style={{ ["--line" as string]: i }}>{w}</span>
              ))}
            </h1>
            {page?.intro && <RichText value={page.intro} className="prose-on-ink hero-after mt-6 max-w-[52ch] text-lg leading-relaxed text-paper-text/85" />}
            <nav aria-label="Procedures" className="hero-after mt-10">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-paper-text/60">Jump to a procedure</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {sorted.map((p) => (
                  <li key={p._id}>
                    <a href={`#${clean(p.slug)}`} className="inline-block rounded-full border border-paper/25 px-4 py-2 text-sm text-paper-text/90 transition-colors hover:border-copper-light hover:text-copper-light">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="hero-after relative lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
              <Image src="/procedures/3d/hip-tha-v2.jpg" alt="3D illustration of a total hip replacement inside a patient" fill preload sizes="(min-width: 1024px) 560px, 100vw" className="kenburns object-cover" />
            </div>
            <figure className="absolute -bottom-24 -right-2 hidden w-32 rotate-[3deg] border-[5px] border-ink-raised shadow-[0_25px_50px_-20px_rgba(0,0,0,0.6)] sm:block md:w-36">
              <div className="relative aspect-square">
                <Image src={carePhoto.src} alt={carePhoto.alt} fill sizes="200px" className="object-cover" />
              </div>
              <figcaption className="bg-ink-raised px-2 py-1.5 text-[0.6875rem] uppercase tracking-[0.14em] text-paper-text/70">{carePhoto.caption}</figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* One "chapter" per procedure --------------------------------------- */}
      {sorted.map((p, i) => {
        const slug = clean(p.slug) ?? "";
        const extras = careExtras[slug];
        const matched = (reviews?.featured ?? []).filter((r) => extras?.reviewAuthors.includes(r.author ?? ""));
        const flip = i % 2 === 1;
        const cat = PROCEDURE_CATEGORY_LABELS[clean(p.category) ?? ""];
        return (
          <div key={p._id}>
            <section id={slug} aria-labelledby={`${slug}-title`} className={`scroll-mt-6 ${flip ? "bg-paper-deep" : "bg-paper"}`}>
              <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`reveal relative lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                    {procedureGuides[slug] && (
                      <Link href={`/care/${slug}`} className="group relative block aspect-[4/3] overflow-hidden shadow-[0_30px_60px_-35px_rgba(14,26,43,0.6)]">
                        <Image src={procedureGuides[slug].model.src} alt={procedureGuides[slug].model.alt} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </Link>
                    )}
                  </div>
                  <div className={`reveal lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                    <p className="eyebrow text-copper-dark">
                      <span className="mr-3 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {cat}
                    </p>
                    <h2 id={`${slug}-title`} className="mt-5 text-4xl leading-[1.05] md:text-[3.25rem]">
                      <Link href={`/care/${slug}`} className="hover:text-copper-dark">{p.title}</Link>
                    </h2>
                    {p.summary && <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate">{p.summary}</p>}
                    {(p.highlights?.length ?? 0) > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {p.highlights!.map((h) => (
                          <li key={h} className="rounded-full border border-rule bg-paper px-3 py-1 text-sm">{h}</li>
                        ))}
                      </ul>
                    )}
                    <Link href={`/care/${slug}`} className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-copper-dark">
                      Before, during &amp; after surgery <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>

                {/* Info boxes */}
                {(extras?.studies.length || reviews?.rating) && (
                  <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {extras?.studies.slice(0, 2).map((s, k) => (
                      <article key={s.title} className="reveal-side flex flex-col border-t-2 border-copper bg-white p-7 shadow-[0_20px_45px_-30px_rgba(14,26,43,0.45)]" style={{ ["--d" as string]: k }}>
                        <p className="flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-copper-dark">
                          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7 15h10" /></svg>
                          From Dr. Sarpong&rsquo;s research
                        </p>
                        <p className="mt-4 flex-1 font-serif text-[1.3rem] leading-snug">{s.finding}</p>
                        <p className="mt-5 border-t border-rule pt-4 text-sm text-slate">
                          <span className="italic">{s.journal}</span>, {s.year}
                          <SmartLink href={studyUrl(s)} className="ml-2 whitespace-nowrap text-copper-dark hover:underline">PubMed ↗</SmartLink>
                        </p>
                      </article>
                    ))}
                    {matched.length > 0 ? (
                      <figure className="reveal-side flex flex-col bg-ink p-7 text-paper shadow-[0_20px_45px_-30px_rgba(14,26,43,0.6)]" style={{ ["--d" as string]: 2 }}>
                        <p className="flex items-center justify-between text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-copper-light">
                          Patient voice <Stars rating={5} className="text-xs normal-case text-copper-light" />
                        </p>
                        <blockquote className="mt-4 flex-1 font-serif text-[1.25rem] leading-snug">“{matched[0].quote}”</blockquote>
                        <figcaption className="mt-5 border-t border-ink-line pt-4 text-sm text-paper-text/70">
                          {[matched[0].author, matched[0].procedure, "Google review"].filter(Boolean).join(" · ")}
                        </figcaption>
                      </figure>
                    ) : reviews?.rating ? (
                      <div className="reveal-side flex flex-col justify-between bg-ink p-7 text-paper" style={{ ["--d" as string]: 2 }}>
                        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-copper-light">Patient reviews</p>
                        <p className="mt-4">
                          <span className="font-serif text-6xl">{reviews.rating.toFixed(1)}</span>
                          <Stars rating={reviews.rating} className="ml-3 align-middle text-lg text-copper-light" />
                        </p>
                        <p className="mt-2 text-paper-text/75">{reviews.count ? `${reviews.count} Google reviews` : "Google reviews"}</p>
                        <Link href="/media#reviews" className="mt-6 text-sm font-medium text-copper-light">Read what patients say →</Link>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            </section>
            {i === 1 && (
              <PhotoBand
                src="/photos/patient-2.jpg"
                alt="Dr. Sarpong with a patient in clinic"
                eyebrow="Your plan"
                title="Every recommendation starts with a conversation."
                position="50% 12%"
                parallax={false}
                link={{ href: booking.href, label: booking.label }}
              />
            )}
          </div>
        );
      })}

      {/* Closing CTA --------------------------------------------------------- */}
      <section className="bg-ink text-paper">
        <div className="reveal mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-8 px-6 py-16 md:px-10 md:py-20">
          <div>
            <p className="eyebrow text-copper-light">Not sure which option is right for you?</p>
            <p className="mt-4 max-w-[22ch] font-serif text-4xl leading-[1.05] md:text-5xl">Let&rsquo;s find the right plan for your hip or knee.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
            {phone && <a href={telHref(phone)} className="btn btn-ghost-light">Call {phone}</a>}
          </div>
        </div>
      </section>
    </>
  );
}
