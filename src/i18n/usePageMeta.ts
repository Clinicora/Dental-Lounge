import { useEffect } from "react";
import { clinic, mapsDirectionsUrl } from "../content/clinic";
import { site } from "../content/site.config";
import { services } from "../content/services";
import { useLanguage } from "./useLanguage";
import type { L10n } from "./types";

interface PageMeta {
  title: L10n;
  description: L10n;
  path?: string;
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
}

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setAlternate(lang: string, href: string) {
  const selector = `link[rel="alternate"][hreflang="${lang}"]`;
  let tag = document.head.querySelector<HTMLLinkElement>(selector);
  if (!tag) {
    tag = document.createElement("link");
    tag.rel = "alternate";
    tag.hreflang = lang;
    document.head.appendChild(tag);
  }
  tag.href = href;
}

function upsertLink(rel: string, href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement("link");
    tag.setAttribute("rel", rel);
    document.head.appendChild(tag);
  }
  tag.setAttribute("href", href);
}

function injectStructuredData(lang: string) {
  const origin = window.location.origin;
  const isAr = lang === "ar";
  const socialLinks = [site.social.facebook, site.social.instagram, site.social.tiktok].filter(Boolean);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${origin}/#clinic`,
    name: isAr ? clinic.arName : clinic.name,
    alternateName: isAr ? clinic.name : clinic.arName,
    url: origin,
    image: `${origin}/images/og-cover.jpg`,
    logo: `${origin}/favicon.svg`,
    telephone: site.contact.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address[isAr ? "ar" : "en"],
      addressLocality: site.location.area[isAr ? "ar" : "en"],
      addressCountry: "EG",
    },
    areaServed: { "@type": "City", name: site.location.area[isAr ? "ar" : "en"] },
    hasMap: mapsDirectionsUrl,
    medicalSpecialty: "Dentistry",
    availableService: services.map((service) => ({
      "@type": "MedicalProcedure",
      name: service.title[isAr ? "ar" : "en"],
      url: `${origin}/services/${service.slug}`,
    })),
    description: site.identity.about[isAr ? "ar" : "en"].join(" "),
  };

  if (clinic.coordinates) {
    data.geo = {
      "@type": "GeoCoordinates",
      latitude: clinic.coordinates.lat,
      longitude: clinic.coordinates.lng,
    };
  }
  if (socialLinks.length) data.sameAs = socialLinks;
  if (site.rating) {
    data.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: String(site.rating.value),
      reviewCount: String(site.rating.count),
    };
  }
  if (site.hours.some((day) => day.open && day.close)) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    data.openingHoursSpecification = site.hours
      .filter((day) => day.open && day.close)
      .map((day) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: days.find((value) => day.day.en.startsWith(value.slice(0, 3))) ?? day.day.en,
        opens: day.open,
        closes: day.close,
      }));
  }

  let script = document.getElementById("clinic-structured-data") as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "clinic-structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/** Keeps title, description, Open Graph, structured data and canonical metadata in sync per locale. */
export function usePageMeta({ title, description, path, image, type = "website", noindex = false }: PageMeta) {
  const { lang } = useLanguage();

  useEffect(() => {
    const localizedTitle = title[lang] as string;
    const localizedDescription = description[lang] as string;
    const origin = window.location.origin;
    const canonical = `${origin}${path ?? window.location.pathname}`;
    const absoluteImage = new URL(image ?? "/images/og-cover.jpg", origin).href;

    document.title = localizedTitle;
    upsertMeta("name", "description", localizedDescription);
    upsertMeta("name", "language", lang === "ar" ? "Arabic" : "English");
    upsertMeta("property", "og:title", localizedTitle);
    upsertMeta("property", "og:description", localizedDescription);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("property", "og:site_name", lang === "ar" ? site.identity.nameAr : site.identity.name);
    upsertMeta("property", "og:locale", lang === "ar" ? "ar_EG" : "en_US");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", localizedTitle);
    upsertMeta("name", "twitter:description", localizedDescription);
    upsertMeta("name", "twitter:image", absoluteImage);
    upsertLink("canonical", canonical);
    const basePath = path ?? window.location.pathname;
    setAlternate("ar", `${origin}${basePath}?lang=ar`);
    setAlternate("en", `${origin}${basePath}?lang=en`);
    setAlternate("x-default", `${origin}${basePath}`);
    injectStructuredData(lang);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
  }, [title, description, path, image, type, lang, noindex]);
}
