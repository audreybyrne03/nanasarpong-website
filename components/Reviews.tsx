import type { SiteSettings } from "@/sanity/lib/types";

import { SmartLink } from "./SmartLink";

type ReviewsData = NonNullable<SiteSettings["reviews"]>;

/** Five stars filled to the rating, e.g. 4.9 → 4 full + 90% of the fifth. */
export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span className={`relative inline-block leading-none tracking-[0.18em] ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
      <span aria-hidden className="opacity-25">★★★★★</span>
      <span aria-hidden className="absolute inset-0 overflow-hidden whitespace-nowrap" style={{ width: `${(rating / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

/** Rating summary + featured Google reviews. Renders nothing until a real rating or reviews are entered. */
export function GoogleReviews({ reviews, tone = "ink", limit = 3 }: { reviews?: ReviewsData | null; tone?: "ink" | "paper"; limit?: number }) {
  const rating = reviews?.rating ?? null;
  const featured = (reviews?.featured ?? []).slice(0, limit);
  if (!rating && !featured.length) return null;
  const onInk = tone === "ink";
  const muted = onInk ? "text-paper-text/65" : "text-slate";
  return (
    <div>
      {rating != null && (
        <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
          <span className="font-serif text-6xl leading-none tabular-nums">{rating.toFixed(1)}</span>
          <span className="pb-1">
            <Stars rating={rating} className={`text-2xl ${onInk ? "text-copper-light" : "text-copper"}`} />
            <span className={`mt-1.5 block text-sm ${muted}`}>
              {reviews?.count ? `${reviews.count} Google reviews` : "Google rating"}
            </span>
          </span>
        </div>
      )}
      {featured.length > 0 && (
        <ul className={`mt-8 border-t pt-7 ${onInk ? "space-y-7 border-ink-line" : `grid gap-10 border-rule ${featured.length >= 3 ? "md:grid-cols-3" : featured.length === 2 ? "md:grid-cols-2" : "max-w-3xl"}`}`}>
          {featured.map((r, i) => (
            <li key={i}>
              <Stars rating={5} className={`text-sm ${onInk ? "text-copper-light" : "text-copper"}`} />
              <blockquote className={`mt-2 font-serif leading-snug ${!onInk && featured.length === 1 ? "text-2xl md:text-3xl" : "text-xl"}`}>“{r.quote}”</blockquote>
              <p className={`mt-2 text-sm ${muted}`}>
                {[r.author, r.date, "via Google"].filter(Boolean).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}
      {reviews?.googleUrl && (
        <p className="mt-8">
          <SmartLink href={reviews.googleUrl} className={`btn ${onInk ? "btn-copper" : "btn-ink"}`}>
            Read all reviews on Google <span aria-hidden>→</span>
          </SmartLink>
        </p>
      )}
    </div>
  );
}

/** Homepage version: review cards in a grid with a rating footer (edebbi-style). */
export function ReviewCards({ reviews, limit = 6, layout = "grid" }: { reviews?: ReviewsData | null; limit?: number; layout?: "grid" | "stack" }) {
  const featured = (reviews?.featured ?? []).slice(0, limit);
  const rating = reviews?.rating ?? null;
  if (!rating && !featured.length) return null;
  return (
    <div>
      {featured.length > 0 && (
        <ul className={`grid gap-6 ${layout === "stack" ? "" : featured.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : featured.length === 2 ? "md:grid-cols-2" : "max-w-2xl"}`}>
          {featured.map((r, i) => (
            <li key={i} className="flex flex-col border border-rule bg-paper p-7">
              <blockquote className="flex-1 font-serif text-[1.2rem] leading-snug">“{r.quote}”</blockquote>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-rule pt-4 text-[0.6875rem] uppercase tracking-[0.14em] text-slate">
                <span>{[r.procedure, r.author, "Google"].filter(Boolean).join(" · ")}</span>
                <Stars rating={5} className="text-xs text-copper normal-case tracking-[0.1em]" />
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        {rating != null ? (
          <p className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.14em] text-slate">
            <span className="font-serif text-3xl normal-case tracking-normal text-ink">{rating.toFixed(1)}</span>
            <Stars rating={rating} className="text-base normal-case text-copper" />
            <span>Google{reviews?.count ? ` · ${reviews.count} reviews` : ""}</span>
          </p>
        ) : (
          <span />
        )}
        {reviews?.googleUrl && (
          <SmartLink href={reviews.googleUrl} className="link-quiet text-[0.9375rem]">
            Read more reviews <span aria-hidden>→</span>
          </SmartLink>
        )}
      </div>
    </div>
  );
}
