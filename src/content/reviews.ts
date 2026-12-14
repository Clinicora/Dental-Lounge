import type { L10n } from "../i18n/types";
import { site } from "./site.config";

/**
 * Google reviews supplied for this clinic, reproduced as given.
 * Excerpts ending in "…" / "More" stay excerpts; the full text lives on Google.
 */
export const patientReviews: { name: string; age: L10n; text: L10n }[] = site.reviews.map(
  (review) => ({
    name: review.name,
    age: review.date,
    text: review.text,
  }),
);

export const hasReviews = patientReviews.length > 0;
