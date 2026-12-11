import { PhotoBand } from "@/components/PhotoBand";
import { GoogleReviews, ReviewCards } from "@/components/Reviews";
import { EmptyNote, Section } from "@/components/PageHeader";
import { RichText } from "@/components/RichText";
import { SanityImage } from "@/components/SanityImage";
import { SmartLink } from "@/components/SmartLink";
import { PATIENT_PHOTOS_CONSENT_CONFIRMED, patientPhotos, patientReels } from "@/content/gallery";
import Image from "next/image";
import { sectionMetadata } from "@/lib/pageMeta";
import { clean, formatDate, MEDIA_TYPE_LABELS } from "@/lib/site";
import { getMedia, getSettings, getTestimonials } from "@/sanity/lib/data";

export const generateMetadata = sectionMetadata("mediaPage", "Media", "/media");

/** Re-render twice a day so the live Google rating and reviews stay current. */
export const revalidate = 43200;

export default async function MediaPage() {
  const [settings, items, testimonials] = await Promise.all([getSettings(), getMedia(), getTestimonials()]);
  const links = settings.mediaLinks ?? {};
  const reviews = settings.reviews ?? {};
  const page = settings.mediaPage;
  const email = settings.contact?.mediaEmail;

  let n = 0;
  const pad = () => String(++n).padStart(2, "0");

  return (
    <>
      <header className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-16 pt-10 md:px-10 md:pb-20 md:pt-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-copper-light">Media</p>
            <div className="hero-rule mt-5 h-px w-24 bg-copper" aria-hidden />
            <h1 className="mt-8 text-5xl leading-[1.02] md:text-7xl">{page?.title || "Media"}</h1>
            {page?.intro && <RichText value={page.intro} className="prose-on-ink mt-6 max-w-[52ch] text-lg leading-relaxed text-paper-text/85" />}
            {(links.linkedinUrl || links.instagramUrl) && (
              <p className="mt-8 flex flex-wrap gap-3">
                {links.linkedinUrl && <SmartLink href={links.linkedinUrl} className="btn btn-ghost-light">LinkedIn <span aria-hidden>→</span></SmartLink>}
                {links.instagramUrl && <SmartLink href={links.instagramUrl} className="btn btn-ghost-light">Instagram <span aria-hidden>→</span></SmartLink>}
              </p>
            )}
          </div>
          <aside aria-labelledby="reviews-title" className="lg:col-span-5">
            <div className="border border-ink-line bg-ink-raised p-8 text-paper">
              <p className="eyebrow text-copper-light">Testimonials</p>
              <h2 id="reviews-title" className="mt-4 text-3xl leading-tight">{reviews.heading || "Patient reviews"}</h2>
              {reviews.rating || reviews.featured?.length ? (
                <div className="mt-6">
                  <GoogleReviews reviews={reviews} limit={1} />
                </div>
              ) : (
                <>
                  {reviews.text && <p className="mt-4 text-paper-text/80">{reviews.text}</p>}
                  {reviews.googleUrl && (
                    <p className="mt-8">
                      <SmartLink href={reviews.googleUrl} className="btn btn-copper">Read reviews on Google <span aria-hidden>→</span></SmartLink>
                    </p>
                  )}
                </>
              )}
              {testimonials.length > 0 && (
                <ul className="mt-8 space-y-7 border-t border-ink-line pt-7">
                  {testimonials.slice(0, 3).map((t) => (
                    <li key={t._id}>
                      <blockquote className="font-serif text-xl leading-snug">“{t.quote}”</blockquote>
                      <p className="mt-2 text-sm text-paper-text/60">{[t.attribution, t.procedure].filter(Boolean).join(" · ")}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </header>
      {(reviews.rating || (reviews.featured?.length ?? 0) > 0 || testimonials.length > 0) && (
        <Section number={pad()} label="Patient reviews & testimonials" title="What patients actually say." tone="deep" id="reviews">
          <ReviewCards reviews={reviews} limit={12} />
          {testimonials.length > 0 && (
            <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t._id} className="flex flex-col border border-rule bg-paper p-7">
                  <blockquote className="flex-1 font-serif text-[1.2rem] leading-snug">“{t.quote}”</blockquote>
                  <p className="mt-6 border-t border-rule pt-4 text-[0.6875rem] uppercase tracking-[0.14em] text-slate">
                    {[t.procedure, t.attribution, "Patient testimonial"].filter(Boolean).join(" · ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}
      <Section number={pad()} label="Patient stories" title="In their own words." id="stories">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed">
              Dr. Sarpong&rsquo;s patient{" "}
              <SmartLink href={patientReels.profileUrl} className="link-quiet font-medium text-copper-dark">@{patientReels.handle}</SmartLink>{" "}
              shares his story as a patient of Dr. Sarpong on Instagram.
            </p>
            <p className="mt-6">
              <SmartLink href={patientReels.profileUrl} className="btn btn-ghost">Follow his story on Instagram <span aria-hidden>→</span></SmartLink>
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {patientReels.reels.map((r, i) => (
              <li key={r.id} className="border border-rule bg-paper">
                <iframe
                  src={`https://www.instagram.com/reel/${r.id}/embed/`}
                  title={`Instagram reel ${i + 1} from @${patientReels.handle}`}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  className="block h-[38rem] w-full bg-white"
                />
                <p className="border-t border-rule px-4 py-3 text-sm">
                  <SmartLink href={r.url} className="link-quiet text-copper-dark">Watch on Instagram <span aria-hidden>→</span></SmartLink>
                </p>
              </li>
            ))}
          </ul>
        </div>
        {PATIENT_PHOTOS_CONSENT_CONFIRMED && patientPhotos.length > 0 && (
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {patientPhotos.map((p) => (
              <li key={p.src} className="relative aspect-[3/4] overflow-hidden bg-paper-deep">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        )}
      </Section>
      <PhotoBand src="/photos/speaking-microphone.jpg" alt="Dr. Sarpong speaking into a microphone" eyebrow="In the media" title="Joint replacement, explained." position="35% 40%" align="right" />
      <Section number={pad()} label="Videos, features & recognition" id="media">
        <div>
          <div>
            {items.length ? (
              <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {items.map((m) => (
                  <li key={m._id} className="border-t border-ink pt-5">
                    {m.image && <SanityImage image={m.image} width={420} aspect={16 / 9} sizes="(min-width: 1024px) 360px, 100vw" className="mb-4 h-auto w-full" />}
                    <p className="text-sm text-slate">
                      <span className="text-copper-dark">{MEDIA_TYPE_LABELS[clean(m.type) ?? ""] ?? "Media"}</span>
                      {m.outlet && ` · ${m.outlet}`}
                      {m.date && ` · ${formatDate(m.date, "month")}`}
                    </p>
                    <h2 className="mt-2 text-2xl leading-snug">
                      {m.url ? <SmartLink href={m.url} className="link-quiet">{m.title}</SmartLink> : m.title}
                    </h2>
                    {m.summary && <p className="mt-2 text-[0.9375rem] text-slate">{m.summary}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyNote>Media features will appear here.</EmptyNote>
            )}
          </div>

        </div>
      </Section>
      <Section number={pad()} label="Press inquiries" tone="deep" id="press">
        <p className="max-w-[60ch] text-lg">
          Dr. Sarpong comments on joint replacement, surgical technology and artificial intelligence, health equity, and the business of medicine.
        </p>
        <p className="mt-6">
          {email ? (
            <SmartLink href={`mailto:${email}?subject=Media%20inquiry`} className="btn btn-ink">E-mail a media request</SmartLink>
          ) : (
            <SmartLink href="/appointments#contact" className="btn btn-ghost">Contact</SmartLink>
          )}
        </p>
      </Section>
    </>
  );
}
