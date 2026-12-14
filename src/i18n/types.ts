import { phoneTel, site, whatsappBaseUrl } from "../content/site.config";

export type Locale = "ar" | "en";

/** A localized value, keyed by locale. */
export type L10n<T = string> = Record<Locale, T>;

export const CLINIC_PHONE_DISPLAY = site.contact.phoneDisplay;
export const CLINIC_PHONE_E164 = site.contact.phoneE164;
export const CLINIC_PHONE_TEL = phoneTel;
export const CLINIC_WHATSAPP_NUMBER = site.contact.whatsappNumber;
export const CLINIC_WHATSAPP_BASE_URL = whatsappBaseUrl;

export function whatsappUrl(message: string) {
  return `${CLINIC_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
