import type { L10n } from "../i18n/types";
import { site } from "./site.config";

/**
 * Contact details and identity, derived from site.config.ts.
 * Pages read from here — edit the clinic text in site.config.ts only.
 */
export const clinic = {
  name: site.identity.name,
  arName: site.identity.nameAr,
  shortName: site.identity.shortName,
  phoneDisplay: site.contact.phoneDisplay,
  instagram: site.social.instagram || null,
  facebook: site.social.facebook || null,
  googleReviewsUrl: site.contact.googleReviewsUrl || null,
  website: site.contact.website || null,
  mapsQuery: site.location.mapsQuery,
  coordinates: site.location.coordinates,
  address: site.location.address satisfies L10n,
  locations: site.location.branches,
  hours: site.hours,
  whatsappMessage: {
    ar: `مرحباً ${site.identity.nameAr}، أود الاستفسار عن حجز موعد.`,
    en: `Hello ${site.identity.name}, I would like to ask about booking an appointment.`,
  } satisfies L10n,
} as const;

export const mapsEmbedUrl = site.location.mapsEmbedUrl;

export const mapsQueryString =
  site.location.mapsQuery ||
  (site.location.coordinates
    ? `${site.location.coordinates.lat},${site.location.coordinates.lng}`
    : site.location.address.en);

export const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQueryString)}`;

/** Google reviews link, or a Maps search for the place when no review link was supplied. */
export const reviewsUrl =
  site.contact.googleReviewsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.identity.name)}`;
