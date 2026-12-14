import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { RichText } from "@/components/RichText";
import { SmartLink } from "@/components/SmartLink";
import { XrayCase } from "@/components/XrayCase";
import { careExtras, studyUrl } from "@/content/care-extras";
import { afterSurgery, beforeSurgery, callIf, procedureGuides } from "@/content/procedure-guides";
import { bookingLink } from "@/lib/booking";
import { buildMetadata } from "@/lib/metadata";
import { clean, DEFAULT_SITE_TITLE, PROCEDURE_CATEGORY_LABELS, telHref } from "@/lib/site";
import { getProcedure, getProcedures, getSettings } from "@/sanity/lib/data";

export async function generateStaticParams() {
  return (await getProcedures()).map((p) => ({ slug: clean(p.slug) }));
}

export async function generateMetadata(props: PageProps<"/care/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const [procedure, settings] = await Promise.all([getProcedure(slug), getSettings()]);
  if (!procedure) return { title: "Not found" };
  const title = clean(procedure.seo?.metaTitle) || clean(procedure.title);
  return {
    title,
    ...buildMetadata({
      siteTitle: clean(settings.title) || DEFAULT_SITE_TITLE,
      title,
      description: procedure.seo?.metaDescription || procedure.summary || settings.description,
      path: `/care/${clean(procedure.slug)}`,
    }),
    ...(procedure.seo?.noIndex ? { robots: { index: false } } : {}),
  };
}

function Bullets({ items, tone = "paper" }: { items: string[]; tone?: "paper" | "ink" }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 leading-relaxed">
          <span aria-hidden className={`mt-[0.75em] h-px w-4 shrink-0 ${tone === "ink" ? "bg-copper-light" : "bg-copper"}`} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Block({ id, n, label, title, children, tone = "paper" }: { id: string; n: string; label: string; title?: string; children: React.ReactNode; tone?: "paper" | "deep" | "ink" }) {
  const bg = tone === "ink" ? "bg-ink text-paper" : tone === "deep" ? "bg-paper-deep" : "bg-paper";
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-20 ${bg}`}>
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="reveal">
          <p className={`eyebrow ${tone === "ink" ? "text-copper-light" : "text-copper-dark"}`}>
            <span className="mr-3 tabular-nums">{n}</span>
            {label}
          </p>
          {title && <h2 id={`${id}-h`} className="mt-5 max-w-[24ch] text-4xl leading-[1.05] md:text-5xl">{title}</h2>}
          {!title && <h2 id={`${id}-h`} className="sr-only">{label}</h2>}
        </div>
        <div className="reveal mt-10">{children}</div>
      </div>
    </section>
  );
}

export default async function ProcedurePage(props: PageProps<"/care/[slug]">) {
  const { slug } = await props.params;
  const [procedure, procedures, settings] = await Promise.all([getProcedure(slug), getProcedures(), getSettings()]);
  if (!procedure) notFound();
  const booking = bookingLink(settings);
  const phone = settings.appointments?.phone;
  const s = clean(procedure.slug) ?? "";
  const g = procedureGuides[s];
  const studies = careExtras[s]?.studies ?? [];
  const others = procedures.filter((p) => p._id !== procedure._id);

  const nav = [
    ["overview", "Overview"],
    ...(g ? [["evaluation", "Diagnosis & options"], ["approach", "Dr. Sarpong's approach"], ...(g.xrays.length ? [["imaging", "X-rays"]] : []), ["expect", "What to expect"]] : []),
    ...(studies.length ? [["research", "Research"]] : []),
    ...(g ? [["questions", "Questions to ask"]] : []),
  ] as [string, string][];
  let n = 0;
  const hx = g?.xrays.find((x) => x.before && x.after);
  const num = () => String(++n).padStart(2, "0");

  return (
    <article>
      {/* Hero ------------------------------------------------------------- */}
      <header className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-14 pt-10 md:px-10 md:pb-20 md:pt-14 lg:grid-cols-12">
          <div className={hx ? "lg:col-span-5" : "lg:col-span-6"}>
            <p className="text-sm text-paper-text/75">
              <Link href="/care" className="underline decoration-ink-line underline-offset-4 hover:text-paper hover:decoration-copper">Hip &amp; Knee Care</Link>
              {procedure.category && <span> / {PROCEDURE_CATEGORY_LABELS[clean(procedure.category)]}</span>}
            </p>
            <div className="hero-rule mt-5 h-px w-24 bg-copper" aria-hidden />
            <h1 className={`mt-8 max-w-[16ch] text-5xl leading-[1.02] md:text-6xl ${hx ? "lg:text-[3.4rem]" : ""}`}>{procedure.title}</h1>
            {procedure.summary && <p className="hero-after mt-6 max-w-[48ch] text-lg text-paper-text/85">{procedure.summary}</p>}
            <div className="hero-after mt-8 flex flex-wrap gap-3">
              <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
              {phone && <a href={telHref(phone)} className="btn btn-ghost-light">Call {phone}</a>}
            </div>
          </div>
          {g && hx && (
            <figure className="hero-after lg:col-span-7">
              <div className={`grid gap-2 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] ${g.model.kind === "xray" ? "grid-cols-2" : hx.before && hx.after ? "grid-cols-[1.4fr_1fr_1fr]" : "grid-cols-3"}`}>
                {[
                  ...(g.model.kind !== "xray" ? [{ src: g.model.src, alt: g.model.alt, label: "3D illustration", fit: "object-cover", bg: "bg-[#cfe0ee]" }] : []),
                  ...(hx.before ? [{ src: hx.before[0].src, alt: hx.before[0].label, label: `Before · ${hx.before[0].label}`, fit: "object-contain", bg: "bg-black" }] : []),
                  ...(hx.after ? [{ src: hx.after[0].src, alt: hx.after[0].label, label: `After · ${hx.after[0].label}`, fit: "object-contain", bg: "bg-black" }] : []),
                ].map((im, k) => (
                  <div key={im.src}>
                    <div className={`relative h-64 overflow-hidden sm:h-80 lg:h-[26rem] ${im.bg}`}>
                      <Image src={im.src} alt={im.alt} fill preload={k === 0} sizes="(min-width: 1024px) 220px, 33vw" className={im.fit} />
                    </div>
                    <p className="mt-2 text-xs leading-snug text-paper-text/60">{im.label}</p>
                  </div>
                ))}
              </div>
            </figure>
          )}
          {g && !hx && (
            <figure className="hero-after lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
                <Image src={g.model.src} alt={g.model.alt} fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs text-paper-text/55">3D illustration</figcaption>
            </figure>
          )}
        </div>
        {/* in-page navigation */}
        <nav aria-label="On this page" className="border-t border-ink-line">
          <ul className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-6 py-4 text-sm md:px-10">
            {nav.map(([id, label]) => (
              <li key={id} className="shrink-0"><a href={`#${id}`} className="text-paper-text/75 hover:text-copper-light">{label}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Overview ---------------------------------------------------------- */}
      <Block id="overview" n={num()} label="Overview" title={g ? "What it is" : undefined}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            {g ? (
              <div className="space-y-5 text-lg leading-relaxed">{g.whatItIs.map((t) => <p key={t}>{t}</p>)}</div>
            ) : (
              <RichText value={procedure.body} className="prose-editorial" />
            )}
          </div>
          <aside className="space-y-8 md:col-span-5">
            {(procedure.highlights?.length ?? 0) > 0 && (
              <div className="border-t border-ink pt-5">
                <p className="eyebrow text-copper-dark">At a glance</p>
                <div className="mt-4"><Bullets items={procedure.highlights!} /></div>
              </div>
            )}
          </aside>
        </div>
      </Block>

      {g && (
        <>
          <Block id="evaluation" n={num()} label="Diagnosis & options" title="From diagnosis to a decision" tone="deep">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["How it's diagnosed", g.diagnosis],
                ["Non-surgical options first", g.nonSurgical],
                ["When surgery is the right call", g.whenSurgery],
              ].map(([t, items], k) => (
                <div key={t as string} className="reveal-side border-t-2 border-copper bg-white p-7 shadow-[0_20px_45px_-30px_rgba(14,26,43,0.45)]" style={{ ["--d" as string]: k }}>
                  <h3 className="font-serif text-2xl">{t as string}</h3>
                  <div className="mt-5 text-[0.9375rem]"><Bullets items={items as string[]} /></div>
                </div>
              ))}
            </div>
          </Block>

          <Block id="approach" n={num()} label="Dr. Sarpong's approach" title="How Dr. Sarpong approaches it" tone="ink">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="text-lg text-paper-text/90 md:col-span-7"><Bullets items={g.approach} tone="ink" /></div>
              <div className="md:col-span-5">
                <p className="font-serif text-2xl leading-snug">Is this the right option for you?</p>
                <p className="mt-3 text-paper-text/75">Every recommendation starts with a consultation, an examination and a review of your imaging.</p>
                <p className="mt-6"><SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink></p>
              </div>
            </div>
          </Block>

          {(g.xrays.length > 0 || g.sequences) && (
          <Block id="imaging" n={num()} label="X-rays" title="Before and after, on X-ray">
            <p className="max-w-[64ch] text-slate">Real X-rays, shown beside the 3D illustrations where available. Images are shown without identifying information, and before and after images are not always from the same patient. Tap an X-ray to enlarge it.</p>
            <div className="mt-10 space-y-16">
              {g.xrays.map((x) => <XrayCase key={x.title} c={x} />)}
            </div>
            {g.sequences?.map((seq) => (
              <div key={seq.title} className="mt-16">
                <h3 className="font-serif text-3xl">{seq.title}</h3>
                <ol className={`mt-8 grid gap-6 ${seq.steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                  {seq.steps.map((st, k) => (
                    <li key={st.src} className="reveal-side" style={{ ["--d" as string]: k }}>
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image src={st.src} alt={st.title} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                        <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center bg-ink font-serif text-copper-light">{k + 1}</span>
                      </div>
                      <p className="mt-4 font-serif text-xl">{st.title}</p>
                      <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate">{st.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </Block>
          )}

          <Block id="expect" n={num()} label="What to expect" title="Before and after surgery" tone="deep">
            <p className="max-w-[64ch] text-slate">Every patient&rsquo;s recovery is different, especially after revision and knee surgery. Your care team will give you a plan and instructions for your situation; this is a general guide.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                ["Getting ready", beforeSurgery],
                ["The day of surgery", g.dayOf],
                ["After you go home", afterSurgery],
                ["Call your care team if you have", callIf],
              ].map(([t, items], k) => (
                <div key={t as string} className={`reveal-side p-7 ${k === 3 ? "bg-ink text-paper" : "border-t-2 border-copper bg-white shadow-[0_20px_45px_-30px_rgba(14,26,43,0.45)]"}`} style={{ ["--d" as string]: k }}>
                  <h3 className="font-serif text-2xl">{t as string}</h3>
                  <div className="mt-5 text-[0.9375rem]"><Bullets items={items as string[]} tone={k === 3 ? "ink" : "paper"} /></div>
                </div>
              ))}
            </div>
          </Block>
        </>
      )}

      {studies.length > 0 && (
        <Block id="research" n={num()} label="Research" title="From Dr. Sarpong's research">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {studies.map((st, k) => (
              <article key={st.title} className="reveal-side flex flex-col border-t-2 border-copper bg-white p-7 shadow-[0_20px_45px_-30px_rgba(14,26,43,0.45)]" style={{ ["--d" as string]: k }}>
                <p className="flex-1 font-serif text-[1.3rem] leading-snug">{st.finding}</p>
                <p className="mt-5 border-t border-rule pt-4 text-sm text-slate">
                  <span className="italic">{st.journal}</span>, {st.year}
                  <SmartLink href={studyUrl(st)} className="ml-2 whitespace-nowrap text-copper-dark hover:underline">PubMed ↗</SmartLink>
                </p>
              </article>
            ))}
          </div>
        </Block>
      )}

      {g && (
        <Block id="questions" n={num()} label="Your visit" title="Questions to ask at your visit" tone="deep">
          <div className="grid gap-12 md:grid-cols-12">
            <ol className="space-y-5 md:col-span-7">
              {g.questions.map((q, k) => (
                <li key={q} className="flex gap-5">
                  <span className="font-serif text-3xl leading-none text-copper-dark tabular-nums">{k + 1}</span>
                  <span className="text-lg leading-relaxed">{q}</span>
                </li>
              ))}
            </ol>
            <aside className="space-y-8 md:col-span-5">
              <div>
                <p className="eyebrow text-copper-dark">Read more from the AAOS</p>
                <ul className="mt-4 space-y-2">
                  {g.readMore.map((r) => (
                    <li key={r.url}><SmartLink href={r.url} className="link-quiet">{r.title} ↗</SmartLink></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow text-copper-dark">Other procedures</p>
                <ul className="mt-4 space-y-2">
                  {others.map((p) => (
                    <li key={p._id}><Link href={`/care/${clean(p.slug)}`} className="link-quiet">{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Block>
      )}

      {/* Note + CTA -------------------------------------------------------- */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
          <div className="reveal flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-[22ch] font-serif text-4xl leading-[1.05] md:text-5xl">Ready to talk through your options?</p>
            <div className="flex flex-wrap gap-3">
              <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
              {phone && <a href={telHref(phone)} className="btn btn-ghost-light">Call {phone}</a>}
            </div>
          </div>
          <p className="mt-12 max-w-[80ch] border-t border-ink-line pt-6 text-sm text-paper-text/60">
            A note on what you read here: this page is general information, not a diagnosis or medical advice.
            {g?.model.kind !== "xray" && (
              <>
                {" "}3D illustrations use anatomy from{" "}
                <SmartLink href="https://lifesciencedb.jp/bp3d/" className="underline underline-offset-2">BodyParts3D</SmartLink>, © 2008 Life Science Integrated Database Center, licensed under{" "}
                <SmartLink href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en" className="underline underline-offset-2">CC BY-SA 2.1 Japan</SmartLink>; the illustrations are shared under the same license.
              </>
            )}
          </p>
        </div>
      </section>
    </article>
  );
}
