import Link from "next/link";

import { ImplantExplorer } from "@/components/ImplantExplorer";
import { PublicationCitation } from "@/components/PublicationCitation";
import { AmbientSlides } from "@/components/Slides";
import { StoryPanels } from "@/components/StoryPanels";
import { procedureGuides } from "@/content/procedure-guides";
import { patientPhotos, patientReels, PATIENT_PHOTOS_CONSENT_CONFIRMED } from "@/content/gallery";
import { ReviewCards } from "@/components/Reviews";
import { Section } from "@/components/PageHeader";
import { PhysicianJsonLd } from "@/components/StructuredData";
import { SanityImage } from "@/components/SanityImage";
import { SmartLink } from "@/components/SmartLink";
import { bookingLink } from "@/lib/booking";
import { clean, isActiveWindow, telHref } from "@/lib/site";
import {
  getIndustryRoles,
  getInnovationProjects,
  getLocations,
  getProcedures,
  getProfile,
  getPublicationCount,
  getPublications,
  getSettings,
  getTestimonials,
} from "@/sanity/lib/data";

function Headline({ text, emphasis }: { text: string; emphasis?: string | null }) {
  const em = clean(emphasis);
  const idx = em ? text.lastIndexOf(em) : -1;
  const before = idx > 0 ? text.slice(0, idx).trimEnd() : text;
  return (
    <h1 className="text-[3.25rem] leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[5.5rem]">
      <span className="hero-line" style={{ "--line": 0 } as React.CSSProperties}>{before}</span>
      {idx > 0 && (
        <span className="hero-line italic text-copper-light" style={{ "--line": 1 } as React.CSSProperties}>
          {text.slice(idx)}
        </span>
      )}
    </h1>
  );
}

/** Re-render twice a day so ORCID publications and Google reviews stay current. */
export const revalidate = 43200;

const pad = (n: number) => String(n).padStart(2, "0");

export default async function HomePage() {
  const [settings, profile, procedures, projects, roles, publications, pubCount, locations, testimonials] = await Promise.all([
    getSettings(),
    getProfile(),
    getProcedures(),
    getInnovationProjects(),
    getIndustryRoles(),
    getPublications(),
    getPublicationCount(),
    getLocations(),
    getTestimonials(),
  ]);
  const booking = bookingLink(settings);
  const hero = settings.hero ?? {};
  const featuredProcedures = procedures.filter((p) => p.featured !== false).slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const partners = [...new Set(roles.filter((r) => r.current !== false && r.type !== "committee").map((r) => r.organization))];
  const featuredPubs = (() => {
    const picked = publications.filter((p) => p.featured);
    return (picked.length ? picked : publications.filter((p) => p.type === "journal-article")).slice(0, 3);
  })();
  const honors = (profile.honors ?? []).filter((h) => h.featured).slice(0, 5);
  const activeLocations = locations.filter((l) => isActiveWindow(null, l.endDate));
  const closing = (settings.sectionTitles?.closing || "Request a consultation").split("|").map((s) => s.trim());
  let n = 0;

  return (
    <>
      <PhysicianJsonLd settings={settings} profile={profile} locations={locations} />
      {/* Hero ---------------------------------------------------------- */}
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <AmbientSlides
          className="hero-after -z-10 opacity-30"
          photos={[
            { src: "/photos/podium-panel.jpg", alt: "" },
            { src: "/photos/aaos-annual-meeting.jpg", alt: "" },
            { src: "/photos/teaching-hip-models.jpg", alt: "" },
            { src: "/photos/podium-northeast-arthroplasty.jpg", alt: "" },
          ]}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-10 md:px-10 md:pb-20 md:pt-16 lg:min-h-[calc(100svh-15rem)] lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7 lg:pt-6">
            {hero.eyebrow && <p className="eyebrow hero-after text-copper-light">{hero.eyebrow}</p>}
            <div className="hero-rule mt-5 h-px w-24 bg-copper" aria-hidden />
            <div className="mt-8">
              <Headline text={hero.headline || `${profile.name}, ${profile.credentials}`} emphasis={hero.emphasis} />
            </div>
            {hero.intro && <p className="hero-after mt-8 max-w-[52ch] text-lg leading-relaxed text-paper-text/85">{hero.intro}</p>}
            <div className="hero-after mt-10 flex flex-wrap gap-3">
              <SmartLink href={!hero.primaryCta?.url || hero.primaryCta.url === "/appointments" ? booking.href : hero.primaryCta.url} className="btn btn-copper">
                {!hero.primaryCta?.url || hero.primaryCta.url === "/appointments" ? booking.label : hero.primaryCta.label} <span aria-hidden>→</span>
              </SmartLink>
              {hero.secondaryCta?.url && (
                <SmartLink href={hero.secondaryCta.url} className="btn btn-ghost-light">
                  {hero.secondaryCta.label}
                </SmartLink>
              )}
            </div>
          </div>
          <div className="hero-after relative lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -right-3 -top-3 h-full w-full border border-copper/60" aria-hidden />
              <SanityImage
                image={profile.portrait}
                width={520}
                aspect={4 / 5}
                sizes="(min-width: 1024px) 420px, 90vw"
                className="relative h-auto w-full bg-ink-raised"
                priority
                alt={profile.portrait?.alt || `Portrait of Dr. ${profile.name}`}
              />
            </div>
            <p className="mt-5 text-sm text-paper-text/70">
              <span className="font-serif text-xl text-paper">Dr. {profile.name}</span>
              {profile.credentials && <span className="ml-2">{profile.credentials}</span>}
              {profile.affiliation && <span className="block">{profile.affiliation}</span>}
            </p>
          </div>
        </div>

        {(settings.stats?.length ?? 0) > 0 && (
          <div className="border-t border-ink-line bg-ink/70 backdrop-blur-sm">
            <dl className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3 md:px-10">
              {settings.stats!.map((stat) => (
                <div key={stat.label} className="flex flex-col border-l border-copper/60 pl-5">
                  <dt className="text-sm text-paper-text/70">{stat.label}</dt>
                  <dd className="order-first font-serif text-5xl tabular-nums text-paper">
                    {clean(stat.auto) === "publications" ? `${pubCount}+` : stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* Training & appointments + affiliations (edebbi-style) --------- */}
      {((profile.credentialStrip?.length ?? 0) > 0 || (profile.affiliations?.length ?? 0) > 0 || (profile.recognitionLogos?.length ?? 0) > 0) && (
        <section aria-label="Training and appointments" className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            {(profile.credentialStrip?.length ?? 0) > 0 && (
              <div className="py-12 md:py-14">
                <p className="eyebrow text-slate">Training & appointments</p>
                <ul className="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                  {profile.credentialStrip!.map((c) => (
                    <li key={c.institution}>
                      <p className="font-serif text-[2.1rem] leading-none tracking-[-0.01em]">{c.institution}</p>
                      {c.line1 && <p className="mt-3 text-[0.9375rem] text-slate">{c.line1}</p>}
                      {c.line2 && <p className="text-[0.9375rem] text-slate">{c.line2}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(profile.affiliations?.length ?? 0) > 0 && (
              <div className="border-t border-rule py-10">
                <p className="eyebrow text-slate">Credentialed & affiliated with</p>
                <ul className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-6 font-serif text-[1.35rem] text-ink/80">
                  {profile.affiliations!.map((entry) => {
                    const a = typeof entry === "string" ? { name: entry } : entry;
                    const mark = a.logo && (a.logo.localSrc || a.logo.asset) ? (
                      <SanityImage image={a.logo} width={200} sizes="200px" alt={a.name} className="h-14 w-auto max-w-[190px] object-contain" />
                    ) : (
                      a.name
                    );
                    return <li key={a.name}>{a.url ? <SmartLink href={a.url}>{mark}</SmartLink> : mark}</li>;
                  })}
                </ul>
              </div>
            )}
            {(profile.recognitionLogos?.length ?? 0) > 0 && (
              <div className="border-t border-rule py-10">
                <p className="eyebrow text-slate">Recognized by</p>
                <ul className="mt-7 grid gap-6 sm:grid-cols-3">
                  {profile.recognitionLogos!.map((r) => {
                    const card = (
                      <div className="flex h-full flex-col items-center justify-center gap-4 bg-white px-6 py-7 text-center shadow-[0_1px_2px_rgba(14,26,43,0.06),0_8px_24px_-12px_rgba(14,26,43,0.25)] transition-[transform,box-shadow] duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1.5 hover:shadow-[0_2px_4px_rgba(14,26,43,0.08),0_22px_40px_-16px_rgba(14,26,43,0.4)]">
                        {r.logo && (r.logo.localSrc || r.logo.asset) ? (
                          <SanityImage image={r.logo} width={260} sizes="260px" alt={r.name} className="h-20 w-auto max-w-[220px] object-contain" />
                        ) : (
                          <span className="font-serif text-2xl">{r.name}</span>
                        )}
                        {r.caption && <span className="text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-slate">{r.caption}</span>}
                      </div>
                    );
                    return <li key={r.name}>{r.url ? <SmartLink href={r.url} className="block h-full">{card}</SmartLink> : card}</li>;
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Story panels: OR, patients, podium, classroom ------------------ */}
      <StoryPanels
        label="Dr. Sarpong in practice"
        panels={[
          {
            layout: "split",
            tone: "ink",
            eyebrow: "In the operating room",
            title: settings.pillars?.[0]?.title || "Technology with a purpose",
            text: settings.pillars?.[0]?.text,
            photos: [{ src: "/photos/operating-room.jpg", alt: "Dr. Sarpong performing a joint replacement in the operating room" }],
            link: { href: "/care", label: "Hip & knee care" },
          },
          {
            layout: "split",
            tone: "paper",
            eyebrow: "With patients",
            title: settings.pillars?.[2]?.title || "Care for every patient",
            text: settings.pillars?.[2]?.text,
            quote: { text: "Two months post the surgery I am fully able to engage in my daily life pain free!", by: "George A. · Hip replacement · Google review" },
            photos: PATIENT_PHOTOS_CONSENT_CONFIRMED ? patientPhotos : [{ src: "/photos/operating-room.jpg", alt: "" }],
            link: { href: "/media#reviews", label: "Patient stories" },
          },
          {
            layout: "full",
            eyebrow: "At the podium",
            title: settings.pillars?.[1]?.title || "Evidence, measured",
            text: `${pubCount}+ peer-reviewed publications. ${settings.pillars?.[1]?.text ?? ""}`,
            photos: [{ src: "/photos/podium-northeast-arthroplasty.jpg", alt: "Dr. Sarpong speaking at the Northeast Arthroplasty Conference", position: "30% 40%" }],
            align: "right",
            link: { href: "/research", label: "Research & publications" },
          },
          {
            layout: "full",
            eyebrow: "In the classroom",
            title: "Teaching the next generation of joint surgeons.",
            text: "Charles S. Neer Faculty Teacher of the Year, faculty at 25+ national courses and symposia, and a mentor to students, residents and fellows.",
            photos: [{ src: "/photos/teaching-hip-models.jpg", alt: "Dr. Sarpong teaching a group of nurses with hip replacement models", position: "10% 35%" }],
            align: "right",
            link: { href: "/speaking", label: "Speaking & education" },
          },
        ]}
      />

      {/* Procedures ----------------------------------------------------- */}
      {featuredProcedures.length > 0 && (
        <Section
          number={pad(++n)}
          label="Hip & knee care"
          title="See inside each procedure."
          tone="deep"
          id="care"
          action={<Link href="/care" className="link-quiet text-[0.9375rem]">All conditions & procedures →</Link>}
        >
          <ImplantExplorer
            items={featuredProcedures.map((p) => ({
              slug: clean(p.slug) ?? "",
              title: p.title,
              summary: p.summary,
              alt: p.image?.alt || `3D model of ${p.title}`,
              src: procedureGuides[clean(p.slug) ?? ""]?.model.src ?? "/procedures/3d/hip-tha.jpg",
            }))}
          />
          <p className="mt-14 flex flex-wrap items-center gap-4 border-t border-rule pt-8">
            <span className="font-serif text-2xl">Not sure which option is right for you?</span>
            <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
          </p>
        </Section>
      )}

      {/* Innovation ----------------------------------------------------- */}
      {(featuredProjects.length > 0 || partners.length > 0) && (
        <Section
          number={pad(++n)}
          label="Innovation & industry"
          title={settings.sectionTitles?.innovation || undefined}
          tone="ink"
          id="innovation"
          action={<Link href="/innovation" className="text-[0.9375rem] text-paper-text/80 underline decoration-ink-line underline-offset-4 hover:text-paper hover:decoration-copper">Innovation & industry →</Link>}
        >
          <div className="grid gap-10 md:grid-cols-3">
            {featuredProjects.map((p) => (
              <div key={p._id} className="border-t border-ink-line pt-6">
                {(p.technologies?.length ?? 0) > 0 && <p className="text-xs uppercase tracking-[0.12em] text-copper-light">{p.technologies!.slice(0, 2).join(" · ")}</p>}
                <h3 className="mt-3 text-[1.75rem] leading-tight">{p.title}</h3>
                {p.summary && <p className="mt-3 text-paper-text/75">{p.summary}</p>}
              </div>
            ))}
          </div>
          {partners.length > 0 && (
            <div className="mt-14 border-t border-ink-line pt-8">
              <p className="text-sm text-paper-text/60">Advisory and education roles with</p>
              <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-3 font-serif text-2xl text-paper/90">
                {partners.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      )}

      {/* Research ------------------------------------------------------- */}
      {featuredPubs.length > 0 && (
        <Section
          number={pad(++n)}
          label="Research"
          title={`${pubCount}+ peer-reviewed publications`}
          id="research"
          action={<Link href="/research" className="link-quiet text-[0.9375rem]">All publications →</Link>}
        >
          <ol className="divide-y divide-rule border-y border-rule">
            {featuredPubs.map((p) => (
              <li key={p.id} className="py-7">
                <PublicationCitation pub={p} />
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* Recognition ---------------------------------------------------- */}
      {honors.length > 0 && (
        <section aria-label="Recognition" className="border-y border-rule bg-paper-deep">
          <ul className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 md:px-10 lg:grid-cols-5">
            {honors.map((h) => (
              <li key={h.title}>
                <p className="text-xs font-medium tabular-nums tracking-[0.08em] text-copper-dark">{h.year}</p>
                <p className="mt-1 font-serif text-xl leading-snug">{h.title}</p>
                {h.organization && <p className="mt-1 text-sm text-slate">{h.organization}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Google rating + reviews (only shown once real ones are entered) */}
      {(settings.reviews?.rating || (settings.reviews?.featured?.length ?? 0) > 0) && (
        <Section number={pad(++n)} label="Patient voices" title="What patients actually say." tone="deep" id="reviews">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ReviewCards
                layout="stack"
                reviews={{
                  ...settings.reviews,
                  featured: (settings.reviews?.featured ?? []).filter((r) => ["Jenniffer M.", "R. H.", "Denise G."].includes(r.author ?? "")),
                }}
              />
            </div>
            <figure className="lg:col-span-5">
              <div className="border border-rule bg-white">
                <iframe
                  src={`https://www.instagram.com/reel/${patientReels.reels[0].id}/embed/`}
                  title={`Instagram reel from Dr. Sarpong's patient @${patientReels.handle}`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  className="block h-[40rem] w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-slate">
                A patient&rsquo;s story, from{" "}
                <SmartLink href={patientReels.profileUrl} className="link-quiet text-copper-dark">@{patientReels.handle}</SmartLink>.{" "}
                <Link href="/media#stories" className="link-quiet">More patient stories →</Link>
              </figcaption>
            </figure>
          </div>
        </Section>
      )}

      {/* Testimonials (only shown once consented quotes exist) ---------- */}
      {testimonials.length > 0 && (
        <Section number={pad(++n)} label="Patient voices" id="patients">
          <div className="grid gap-10 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <figure key={t._id} className="border-t border-ink pt-6">
                <blockquote className="font-serif text-2xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-slate">
                  {[t.attribution, t.procedure].filter(Boolean).join(" · ")}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Appointments --------------------------------------------------- */}
      <section className="bg-ink text-paper" aria-labelledby="visit-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-4 pt-16 md:grid-cols-12 md:px-10 md:pb-6 md:pt-24">
          <div className="md:col-span-7">
            <p className="eyebrow text-copper-light">Appointments</p>
            <h2 id="visit-title" className="mt-4 text-4xl leading-[1.05] md:text-6xl">
              {closing[0]}
              {closing[1] && <span className="italic text-copper-light"> {closing[1]}</span>}
            </h2>
            {settings.appointments?.note && <p className="mt-6 max-w-[50ch] text-paper-text/80">{settings.appointments.note}</p>}
            <p className="mt-8 flex flex-wrap gap-3">
              <SmartLink href={booking.href} className="btn btn-copper">{booking.label} <span aria-hidden>→</span></SmartLink>
              {settings.appointments?.phone && (
                <a href={telHref(settings.appointments.phone)} className="btn btn-ghost-light">Call {settings.appointments.phone}</a>
              )}
            </p>
          </div>
          <ul className="space-y-8 md:col-span-5">
            {activeLocations.map((l) => (
              <li key={l._id} className="border-l border-copper/60 pl-5">
                <p className="font-serif text-2xl">{l.name}</p>
                {l.institution && <p className="text-sm text-paper-text/70">{l.institution}</p>}
                {l.address && <p className="mt-2 whitespace-pre-line text-paper-text/85">{l.address}</p>}
                {l.note && <p className="mt-2 text-sm text-copper-light">{l.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
