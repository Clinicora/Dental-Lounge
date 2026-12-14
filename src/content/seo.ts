import type { L10n } from "../i18n/types";
import { site } from "./site.config";
import type { Service } from "./services";
import { services } from "./services";

const { identity, location, contact } = site;

const serviceNames = {
  ar: services.map((service) => service.title.ar),
  en: services.map((service) => service.title.en),
};

const joinList = (items: string[], lang: "ar" | "en") =>
  items.length <= 1
    ? items[0] ?? ""
    : `${items.slice(0, -1).join(lang === "ar" ? "، " : ", ")}${lang === "ar" ? " و" : " and "}${items[items.length - 1]}`;

const ratingLine: L10n | null = site.rating
  ? {
      ar: `تقييم جوجل ${site.rating.value} من ${site.rating.count} مراجعة. `,
      en: `Google rating ${site.rating.value} from ${site.rating.count} reviews. `,
    }
  : null;

export const seo = {
  home: {
    title: {
      ar: `${identity.nameAr} | ${identity.focus.ar} في ${location.area.ar}`,
      en: `${identity.name} | ${identity.focus.en} in ${location.area.en}`,
    },
    description: {
      ar: `${identity.nameAr} في ${location.area.ar}: ${joinList(serviceNames.ar, "ar")}. ${ratingLine?.ar ?? ""}تواصل عبر الهاتف أو واتساب.`,
      en: `${identity.name} in ${location.area.en}: ${joinList(serviceNames.en, "en")}. ${ratingLine?.en ?? ""}Contact by phone or WhatsApp.`,
    },
  },
  about: {
    title: { ar: `عن ${identity.nameAr} | ${identity.focus.ar} في ${location.area.ar}`, en: `About ${identity.name} | ${location.area.en}` },
    description: {
      ar: `تعرّف على ${identity.nameAr} في ${location.area.ar}: ${identity.focus.ar}، فلسفة الرعاية، بيئة العيادة، وفريق الأطباء.`,
      en: `Get to know ${identity.name} in ${location.area.en}: ${identity.focus.en}, its care philosophy, clinic environment and team of doctors.`,
    },
  },
  dentists: {
    title: { ar: `أطباؤنا | ${identity.nameAr}`, en: `Our Doctors | ${identity.name}` },
    description: {
      ar: `تعرّف على فريق أطباء ${identity.nameAr} في ${location.area.ar}، وتخصصاتهم ومؤهلاتهم.`,
      en: `Meet the doctors at ${identity.name} in ${location.area.en}, their specialties and qualifications.`,
    },
  },
  services: {
    title: { ar: `خدمات الأسنان | ${identity.nameAr}`, en: `Dental Services | ${identity.name}` },
    description: {
      ar: `استكشف خدمات ${identity.nameAr} المتاحة حاليًا: ${joinList(serviceNames.ar, "ar")}، مع شرح تعليمي لكل خدمة.`,
      en: `Explore the services currently listed at ${identity.name}: ${joinList(serviceNames.en, "en")}, each explained clearly.`,
    },
  },
  faq: {
    title: { ar: `الأسئلة الشائعة | ${identity.nameAr}`, en: `Frequently Asked Questions | ${identity.name}` },
    description: {
      ar: `إجابات عن أسئلة المواعيد والعلاجات ورعاية المريض ومعلومات ${identity.nameAr} في ${location.area.ar}.`,
      en: `Answers about appointments, treatments, patient care and ${identity.name} in ${location.area.en}.`,
    },
  },
  contact: {
    title: { ar: `تواصل معنا | ${identity.nameAr}`, en: `Contact Us | ${identity.name}` },
    description: {
      ar: `بيانات التواصل مع ${identity.nameAr}: ${location.address.ar} هاتف: ${contact.phoneDisplay}. واتساب وخرائط وروابط التواصل.`,
      en: `Contact ${identity.name}: ${location.address.en} Phone ${contact.phoneDisplay}. WhatsApp, map and social links.`,
    },
  },
  book: {
    title: { ar: `حجز موعد | ${identity.nameAr}`, en: `Book an Appointment | ${identity.name}` },
    description: {
      ar: `جهّز طلب موعد لـ${identity.nameAr} في ${location.area.ar} عبر رسالة واتساب تتضمن بياناتك، ثم أكد الموعد مع فريق العيادة.`,
      en: `Prepare an appointment request for ${identity.name} in ${location.area.en} via WhatsApp, then confirm it with the clinic team.`,
    },
  },
} satisfies Record<string, { title: L10n; description: L10n }>;

export function serviceSeo(service: Service) {
  return {
    title: {
      ar: `${service.title.ar} | ${identity.nameAr}`,
      en: `${service.title.en} | ${identity.name}`,
    } as L10n,
    description: {
      ar: `${service.short.ar} تعرّف على ما يتضمنه العلاج ومن قد يستفيد منه وخطواته العامة في ${identity.nameAr}، ${location.area.ar}.`,
      en: `${service.short.en} Learn what the treatment involves, who it may suit and the general process at ${identity.name}, ${location.area.en}.`,
    } as L10n,
  };
}
