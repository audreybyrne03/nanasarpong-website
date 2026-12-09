import "server-only";

import { unstable_cache } from "next/cache";

import type { SiteSettings } from "@/sanity/lib/types";

/**
 * Live Google rating, review count and recent 5-star reviews for Dr. Sarpong's
 * Google listing, via the Google Places API (New).
 *
 * Needs GOOGLE_PLACES_API_KEY in Vercel. GOOGLE_PLACE_ID is optional: without
 * it the listing is found by name once and cached. Results are cached for 12
 * hours, so Google is called at most a few times a day (well inside the free
 * tier). If the key is missing or Google fails, the rating and reviews
 * entered in Site settings are shown instead.
 *
 * Google allows at most 5 reviews per request ("most relevant"); only 5-star
 * reviews with text are shown, with the reviewer's name as Google displays it.
 */

const API = "https://places.googleapis.com/v1";
const SEARCH_QUERY = "Nana Sarpong, MD, MBA Hospital for Special Surgery 535 E 70th St New York";
const TIMEOUT_MS = 10_000;

type Reviews = NonNullable<SiteSettings["reviews"]>;

interface PlaceResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    authorAttribution?: { displayName?: string; uri?: string };
  }[];
}

async function google<T>(path: string, init: RequestInit & { fieldMask: string }): Promise<T | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch(`${API}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": init.fieldMask },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[google-reviews] ${res.status} ${await res.text().catch(() => "")}`.slice(0, 300));
      return null;
    }
    return (await res.json()) as T;
  } catch (error) {
    console.error("[google-reviews] request failed:", error instanceof Error ? error.message : error);
    return null;
  }
}

async function findPlaceId(): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID;
  const result = await google<{ places?: { id?: string }[] }>("/places:searchText", {
    method: "POST",
    fieldMask: "places.id",
    body: JSON.stringify({ textQuery: SEARCH_QUERY, maxResultCount: 1 }),
  });
  return result?.places?.[0]?.id ?? null;
}

export function toReviews(place: PlaceResponse | null): Partial<Reviews> | null {
  if (!place || place.rating == null) return null;
  const featured = (place.reviews ?? [])
    .filter((r) => r.rating === 5)
    .map((r) => ({
      quote: (r.text?.text || r.originalText?.text || "").trim(),
      author: r.authorAttribution?.displayName ?? null,
      date: r.relativePublishTimeDescription ?? null,
    }))
    .filter((r) => r.quote.length > 0);
  return {
    rating: Math.round(place.rating * 10) / 10,
    count: place.userRatingCount ?? null,
    googleUrl: place.googleMapsUri ?? null,
    featured: featured.length ? featured : null,
  };
}

const fetchLive = unstable_cache(
  async (): Promise<Partial<Reviews> | null> => {
    const id = await findPlaceId();
    if (!id) return null;
    const place = await google<PlaceResponse>(`/places/${encodeURIComponent(id)}`, {
      method: "GET",
      fieldMask: "rating,userRatingCount,reviews,googleMapsUri",
    });
    return toReviews(place);
  },
  ["google-reviews-v1"],
  { revalidate: 60 * 60 * 12, tags: ["google-reviews"] },
);

/** Live Google data layered over what's entered in Site settings. */
export async function withLiveReviews(manual: SiteSettings["reviews"]): Promise<SiteSettings["reviews"]> {
  if (!process.env.GOOGLE_PLACES_API_KEY) return manual;
  const live = await fetchLive().catch(() => null);
  if (!live) return manual;
  return {
    ...manual,
    rating: live.rating ?? manual?.rating,
    count: live.count ?? manual?.count,
    // Keep the link pasted in Site settings if there is one; else Google's own.
    googleUrl: manual?.googleUrl || live.googleUrl,
    featured: live.featured?.length ? live.featured : manual?.featured,
  };
}
