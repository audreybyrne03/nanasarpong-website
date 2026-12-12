import { Section } from "@/components/PageHeader";
import Image from "next/image";

import { OscarScale } from "@/components/OscarScale";
import { PhotoBand } from "@/components/PhotoBand";
import { RichText } from "@/components/RichText";
import { ImmersiveHero } from "@/components/Slides";
import { researchPhotos } from "@/content/gallery";
import { researchFeature } from "@/content/research-feature";
import { PublicationCitation } from "@/components/PublicationCitation";
import { PublicationsBrowser } from "@/components/PublicationsBrowser";
import { SmartLink } from "@/components/SmartLink";
import { sectionMetadata } from "@/lib/pageMeta";
import { getGrants, getPublicationCount, getPublications, getSettings } from "@/sanity/lib/data";

const PUBMED_URL = "https://pubmed.ncbi.nlm.nih.gov/?term=Sarpong+NO%5BAuthor%5D&sort=date";

export const generateMetadata = sectionMetadata("researchPage", "Research & Publications", "/research");

function authorRole(authors?: string) {
  const list = (authors ?? "").split(",").map((a) => a.trim()).filter(Boolean);
  if (!list.length) return null;
  if (/Sarpong/.test(list[0])) return "First author";
  if (/Sarpong/.test(list[list.length - 1])) return "Senior author";
  return null;
}

export default async function ResearchPage() {
  const [settings, publications, count, grants] = await Promise.all([getSettings(), getPublications(), getPublicationCount(), getGrants()]);
  const page = settings.researchPage;
  const featured = publications.filter((p) => p.featured);
  const chapters = publications.filter((p) => p.type === "book-chapter");
  const fromOrcid = publications.filter((p) => p.source === "orcid").length;

  return (
    <>
      <ImmersiveHero
        photos={researchPhotos}
        label="Dr. Sarpong presenting research"
        eyebrow="Research"
        title={page?.title || "Research & Publications"}
        intro={page?.intro ? <RichText value={page.intro} className="prose-on-ink" /> : undefined}
      >
        <dl className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6">
          <div className="flex flex-col border-l border-copper/60 pl-5">
            <dt className="text-sm text-paper-text/70">Peer-reviewed publications</dt>
            <dd className="order-first font-serif text-5xl tabular-nums">{count}</dd>
          </div>
          {grants.length > 0 && (
            <div className="flex flex-col border-l border-copper/60 pl-5">
              <dt className="text-sm text-paper-text/70">Research grants</dt>
              <dd className="order-first font-serif text-5xl tabular-nums">{grants.length}</dd>
            </div>
          )}
          {chapters.length > 0 && (
            <div className="flex flex-col border-l border-copper/60 pl-5">
              <dt className="text-sm text-paper-text/70">Textbook chapters</dt>
              <dd className="order-first font-serif text-5xl tabular-nums">{chapters.length}</dd>
            </div>
          )}
          <div className="flex flex-col justify-end">
            <dt className="sr-only">PubMed</dt>
            <dd>
              <SmartLink href={PUBMED_URL} className="btn btn-ghost-light">View on PubMed <span aria-hidden>→</span></SmartLink>
            </dd>
          </div>
        </dl>
      </ImmersiveHero>

      {featured.length > 0 && (
        <Section number="01" label="Selected publications" tone="deep" id="selected">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <ol className="divide-y divide-rule border-y border-rule lg:col-span-7">
              {featured.map((p) => (
                <li key={p.id} className="py-7">
                  {authorRole(p.authors) && <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-copper-dark">{authorRole(p.authors)}</p>}
                  <PublicationCitation pub={p} />
                </li>
              ))}
            </ol>
            <aside className="lg:col-span-5">
              <div className="reveal-side bg-ink p-8 text-paper shadow-[0_30px_60px_-30px_rgba(14,26,43,0.6)] lg:sticky lg:top-8">
                <p className="eyebrow text-copper-light">{researchFeature.label}</p>
                <p className="mt-6 font-serif text-[4.5rem] leading-none tracking-[0.04em] text-copper-light">OSCAR</p>
                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-paper-text/70">Orthopaedic Surgery Clinical AI Readiness scale</p>
                <p className="mt-5 font-serif text-xl leading-snug">{researchFeature.title.replace(/\s*\(OSCAR\)$/, "")}</p>
                <div className="mt-8">
                  <OscarScale />
                </div>
                {researchFeature.figure && (
                  <figure className="mt-7 bg-white p-3">
                    <Image src={researchFeature.figure.src} alt={researchFeature.figure.alt} width={researchFeature.figure.width} height={researchFeature.figure.height} sizes="(min-width: 1024px) 420px, 90vw" className="h-auto w-full" />
                    <figcaption className="mt-2 text-xs text-slate">{researchFeature.figure.caption}</figcaption>
                  </figure>
                )}
                <p className="mt-7 border-t border-ink-line pt-5 text-sm text-paper-text/75">
                  {researchFeature.authors} · <span className="italic">{researchFeature.journal}</span> · {researchFeature.year}
                </p>
                <SmartLink href={researchFeature.url} className="btn btn-ghost-light mt-6">Read the paper <span aria-hidden>→</span></SmartLink>
              </div>
            </aside>
          </div>
        </Section>
      )}

      <PhotoBand
        src="/photos/aahks-2026-ambient-ai.jpg"
        alt="Slide citing the ambient AI documentation study by Byrne, Arami, Redler, Cooper and Sarpong, shown on the main stage at the AAHKS 2026 Annual Meeting"
        eyebrow="AAHKS Annual Meeting 2026"
        title="Ambient AI research, highlighted on the main stage."
        text="“Ambient AI Documentation Restores Physician Presence: Patient Perceptions of DAX Copilot in an Academic Outpatient Orthopaedic Clinic.” Byrne AR, Arami R, Redler LH, Cooper HJ, Sarpong NO (senior author)."
        position="50% 45%"
      />

      {(grants.length > 0 || chapters.length > 0) && (
        <Section number={featured.length ? "02" : "01"} label="Funded research & textbook chapters" id="grants">
          <div className="grid gap-14 lg:grid-cols-12">
            {grants.length > 0 && (
              <div className="lg:col-span-7">
                <h2 className="text-3xl">Research grants</h2>
                <ul className="mt-6 space-y-7">
                  {grants.map((g) => (
                    <li key={g._id} className="border-t border-ink pt-5">
                      <p className="text-sm tabular-nums text-copper-dark">
                        {g.year}
                        {g.role && <span className="text-slate"> · {g.role}</span>}
                      </p>
                      <p className="mt-2 font-serif text-xl leading-snug">{g.title}</p>
                      <p className="mt-1 text-sm text-slate">
                        {g.funder}
                        {g.showAmount && g.amount ? ` · ${g.amount}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {chapters.length > 0 && (
              <aside className="lg:col-span-5">
                <div className="bg-paper-deep p-7">
                  <h2 className="text-3xl">Textbook chapters</h2>
                  <ul className="mt-6 space-y-5">
                    {chapters.map((c) => (
                      <li key={c.id} className="border-t border-rule pt-4">
                        <p className="font-serif text-lg leading-snug">{c.title}</p>
                        <p className="mt-1 text-sm text-slate">
                          {c.journal && <em>{c.journal}</em>}
                          {c.year && <span>{c.journal ? " · " : ""}{c.year}</span>}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            )}
          </div>
        </Section>
      )}

      <Section number={String((featured.length ? 2 : 1) + (grants.length || chapters.length ? 1 : 0)).padStart(2, "0")} label="All publications" tone="deep" id="publications">
        <PublicationsBrowser publications={publications} />
        <p className="mt-10 max-w-[80ch] text-sm text-slate">
          {fromOrcid > 0
            ? "This list updates automatically from ORCID and is supplemented with Dr. Sarpong’s CV."
            : "This list is drawn from Dr. Sarpong’s CV and updates automatically from ORCID."}
          {" "}Links go to the publisher (DOI) or PubMed.
        </p>
      </Section>
    </>
  );
}
