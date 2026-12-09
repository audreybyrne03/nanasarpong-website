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
