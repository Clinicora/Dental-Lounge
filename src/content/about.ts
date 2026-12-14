import type { L10n } from "../i18n/types";
import { doctorNames, doctorCount, leadDoctor, site } from "./site.config";

const { identity, location } = site;
const lead = leadDoctor;

export const about = {
  eyebrow: { ar: "عن العيادة", en: "About the clinic" },
  title:
    lead && doctorCount === 1
      ? { ar: `${lead.name.ar} وفريق طبي متخصص`, en: `${lead.name.en} and a specialized medical team` }
      : { ar: `عيادة أسنان، في قلب ${location.area.ar}.`, en: `A dental practice, in the heart of ${location.area.en}.` },
  lead: {
    ar: `تعرّف على ${identity.nameAr}: ${identity.focus.ar}، والاهتمام بالتفاصيل، والفريق الذي يعتني بك.`,
    en: `Get to know ${identity.name}: ${identity.focus.en}, the attention to detail, and the team looking after you.`,
  },
  image: "/images/clinic-interior.webp",
  imageAlt: {
    ar: "مساحة داخلية لعيادة أسنان بتصميم هادئ — صورة توضيحية",
    en: "Dental clinic interior with a calm design — representative image",
  },
  imageBadge: { ar: `${identity.nameAr}، ${location.area.ar}`, en: `${identity.name}, ${location.area.en}` },
  intro: {
    eyebrow: { ar: "من نحن", en: "Who we are" },
    title: { ar: "رعاية تبدو بسيطة، لأن التفاصيل مرتبة.", en: "Care that feels simple, because the details are considered." },
    body: identity.about satisfies L10n<string[]>,
    points: identity.highlights satisfies L10n[],
  },
  values: {
    eyebrow: { ar: "فلسفتنا في الرعاية", en: "Our care philosophy" },
    title: { ar: "الطريقة التي نريد أن تشعر بها.", en: "The way we want you to feel." },
    items: [
      {
        icon: "ear",
        title: { ar: "نستمع أولًا", en: "We listen first" },
        text: { ar: "زيارتك تبدأ بمساحة لتحكي ما يشغلك. الفحص والخطة يأتيان بعد فهم قصتك وأسئلتك.", en: "Your visit begins with room to share what is on your mind. Examination and planning come after understanding your story and questions." },
      },
      {
        icon: "message",
        title: { ar: "نشرح بوضوح", en: "We explain clearly" },
        text: { ar: "نريد أن تفهم الخيارات والخطوات والاعتبارات بلغة مباشرة، دون ضغط لاتخاذ قرار.", en: "The aim is for you to understand options, steps and considerations in direct language, without pressure to decide." },
      },
      {
        icon: "heart",
        title: { ar: "نهتم بالراحة", en: "We care about comfort" },
        text: { ar: "من الاستقبال إلى كرسي العلاج، نلتفت للتفاصيل التي تساعدك على الشعور بالاطمئنان.", en: "From reception to the treatment chair, we pay attention to the details that help you feel at ease." },
      },
    ] satisfies { icon: string; title: L10n; text: L10n }[],
    note: {
      ar: `هذه الصياغة مبنية على انطباعات المرضى عن تجربتهم في ${identity.nameAr}.`,
      en: `This wording is shaped by patient feedback about the experience at ${identity.name}.`,
    },
  },
  environment: {
    eyebrow: { ar: "بيئة العيادة", en: "The clinic environment" },
    title: { ar: "مساحة مرتبة، وإيقاع هادئ.", en: "An organised space, at a calmer pace." },
    body: {
      ar: [
        "البيئة جزء من الرعاية. نهدف إلى مساحة نظيفة ومنظمة، بإضاءة مريحة وتفاصيل لا تشتت انتباهك، حتى يكون التركيز على ما تحتاجه أنت.",
        "الصور المعروضة حاليًا توضيحية وستُستبدل بصور العيادة الفعلية. لا نعرضها كأنها صور حقيقية قبل توفير التصوير الرسمي.",
      ],
      en: [
        "The environment is part of the care. The aim is a clean, organised space with comfortable lighting and details that do not distract, so the focus stays on what you need.",
        "The images currently shown are representative and will be replaced with actual clinic photography. They are not presented as real photographs until official photography is available.",
      ],
    },
    images: [
      { src: "/images/clinic-chair.webp", alt: { ar: "غرفة علاج أسنان — صورة توضيحية", en: "Dental treatment room — representative image" } },
      { src: "/images/clinic-room.webp", alt: { ar: "مساحة استقبال عيادة — صورة توضيحية", en: "Clinic reception area — representative image" } },
    ] satisfies { src: string; alt: L10n }[],
  },
  team: {
    eyebrow: { ar: "الفريق", en: "The team" },
    title:
      lead && doctorCount === 1
        ? { ar: `${lead.name.ar} وفريق متخصص.`, en: `${lead.name.en} and a specialized team.` }
        : { ar: "أسماء تعرفها، وملفات مكتملة.", en: "Names you know, profiles that are complete." },
    body: {
      ar: `تضم العيادة ${doctorNames("ar")}.${lead ? ` ${lead.name.ar}${lead.qualifications ? `، ${lead.qualifications.ar}` : ""}${lead.specialty ? `، متخصص في ${lead.specialty.ar}` : ""}، ومعه فريق طبي متخصص في كل خطوة.` : ""}`,
      en: `The clinic team includes ${doctorNames("en")}.${lead ? ` ${lead.name.en}${lead.qualifications ? `, ${lead.qualifications.en}` : ""}${lead.specialty ? `, specializing in ${lead.specialty.en}` : ""}, supported by a specialized medical team at every step.` : ""}`,
    },
  },
  cta: {
    eyebrow: { ar: "تعرف علينا عن قرب", en: "Get to know us" },
    title: { ar: "زيارة واحدة تكفي لتبدأ.", en: "One visit is enough to begin." },
    body: {
      ar: "احجز موعدك أو أرسل استفسارك عبر واتساب، وسيساعدك فريق العيادة في الخطوة التالية.",
      en: "Book an appointment or send your question on WhatsApp, and the clinic team will help with the next step.",
    },
  },
} as const;
