import { GoogleReviews } from "@/components/Reviews";
import { EmptyNote, PageHeader, Section } from "@/components/PageHeader";
import { SanityImage } from "@/components/SanityImage";
import { SmartLink } from "@/components/SmartLink";
import { sectionMetadata } from "@/lib/pageMeta";
import { clean, formatDate, MEDIA_TYPE_LABELS } from "@/lib/site";
import { getMedia, getSettings, getTestimonials } from "@/sanity/lib/data";

export const generateMetadata = sectionMetadata("mediaPage", "Media", "/media");

export default async function MediaPage() {
  const [settings, items, testimonials] = await Promise.all([getSettings(), getMedia(), getTestimonials()]);
  const links = settings.mediaLinks ?? {};
  const reviews = settings.reviews ?? {};
  const page = settings.mediaPage;
  const email = settings.contact?.mediaEmail;

  return (
    <>
      <PageHeader eyebrow="Media" title={page?.title || "Media"} intro={page?.intro} />
      <Section number="01" label="Videos, features & recognition" id="media">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {(links.linkedinUrl || links.instagramUrl) && (
              <p className="mb-10 flex flex-wrap gap-3">
                {links.linkedinUrl && <SmartLink href={links.linkedinUrl} className="btn btn-ghost">LinkedIn <span aria-hidden>→</span></SmartLink>}
                {links.instagramUrl && <SmartLink href={links.instagramUrl} className="btn btn-ghost">Instagram <span aria-hidden>→</span></SmartLink>}
              </p>
            )}
            {items.length ? (
              <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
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

          <aside aria-labelledby="reviews-title" className="lg:col-span-4">
            <div className="bg-ink p-8 text-paper">
              <p className="eyebrow text-copper-light">Testimonials</p>
              <h2 id="reviews-title" className="mt-4 text-3xl leading-tight">{reviews.heading || "Patient reviews"}</h2>
              {reviews.rating || reviews.featured?.length ? (
                <div className="mt-6">
                  <GoogleReviews reviews={reviews} />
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
      </Section>
      <Section number="02" label="Press inquiries" tone="deep" id="press">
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
