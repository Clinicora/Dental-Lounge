import type { L10n } from "../i18n/types";
import {
  branchCount,
  doctorCount,
  doctorNames,
  leadDoctor,
  serviceCount,
  site,
} from "./site.config";

const arDigits = (value: string | number) =>
  String(value).replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);

const { identity, rating, recommend } = site;

/** Three homepage facts, from the clinic's own numbers only. */
const facts: { value: L10n; label: L10n }[] = site.stats?.map((stat) => ({ value: stat, label: { ar: "", en: "" } })) ?? (() => {
  const items: { value: L10n; label: L10n }[] = [];
  if (rating) {
    items.push({
      value: { ar: arDigits(rating.value), en: String(rating.value) },
      label: {
        ar: `تقييم جوجل من ${arDigits(rating.count)} مراجعة`,
        en: `Google rating from ${rating.count} reviews`,
      },
    });
  }
  if (recommend) {
    items.push({
      value: { ar: "%١٠٠", en: "100%" },
      label: recommend,
    });
  }
  if (doctorCount > 1) {
    items.push({
      value: { ar: arDigits(doctorCount), en: String(doctorCount) },
      label: { ar: "أطباء في الفريق", en: "doctors on the team" },
    });
  }
  items.push({
    value: { ar: arDigits(serviceCount), en: String(serviceCount) },
    label: { ar: "خدمات معروضة حاليًا", en: "services currently listed" },
  });
  if (branchCount > 1) {
    items.push({
      value: { ar: `${arDigits(branchCount)} فروع`, en: `${branchCount} branches` },
      label: { ar: `في ${site.location.area.ar}`, en: `in ${site.location.area.en}` },
    });
  }
  return items.slice(0, 3);
})();

const lead = leadDoctor;

export const home = {
  hero: {
    eyebrow: { ar: "ابتسامتك أولويتنا", en: "Your smile, our priority" },
    titlePre: { ar: "ابتسامتك تبدأ برعاية", en: "Your smile starts with" },
    titleAccent: identity.heroAccent,
    lead:
      identity.heroLead ?? {
        ar: `اكتشف ${identity.focus.ar}، بتقنيات حديثة ورعاية تهتم براحتك في كل خطوة.`,
        en: `Explore ${identity.focus.en}, with modern techniques and care focused on your comfort at every step.`,
      },
    image: "/images/hero.webp",
    imageSmall: "/images/hero.webp",
    imageAlt: {
      ar: "طبيبة أسنان تعالج مريضة داخل العيادة — صورة توضيحية",
      en: "A dentist treating a patient in a clinic — representative image",
    },
    badge:
      lead ? lead.name : { ar: `${arDigits(doctorCount)} أطباء`, en: `${doctorCount} doctors` },
    badgeSub: lead?.specialty ?? identity.focus,
  },
  facts: facts satisfies { value: L10n; label: L10n }[],
  intro: {
    eyebrow: { ar: `أهلاً بك في ${identity.shortNameAr}`, en: `Welcome to ${identity.shortName}` },
    title: { ar: "رعاية مصممة حول راحتك وابتسامتك.", en: "Care shaped around your comfort and smile." },
    body: identity.about satisfies L10n<string[]>,
    points: identity.highlights satisfies L10n[],
    image: "/images/clinic-interior.webp",
    imageAlt: {
      ar: "داخل عيادة أسنان بكرسي وإضاءة هادئة — صورة توضيحية",
      en: "Dental clinic interior with a chair and calm lighting — representative image",
    },
    imageSmall: "/images/clinic-room.webp",
    imageSmallAlt: {
      ar: "غرفة علاج أسنان مجهزة — صورة توضيحية",
      en: "Equipped dental treatment room — representative image",
    },
    cardValue:
      rating
        ? { ar: `${arDigits(rating.value)} ★`, en: `${rating.value} ★` }
        : lead
          ? lead.name
          : { ar: `${arDigits(doctorCount)} أطباء`, en: `${doctorCount} doctors` },
    cardLabel:
      rating
        ? {
            ar: `تقييم جوجل — ${arDigits(rating.count)} مراجعة`,
            en: `Google rating — ${rating.count} reviews`,
          }
        : lead?.specialty ?? { ar: "في فريق العيادة", en: "in the clinic team" },
  },
  services: {
    eyebrow: { ar: "خدماتنا", en: "Our services" },
    title: { ar: "علاجات أساسية، بعناية واضحة.", en: "Essential care, thoughtfully explained." },
    lead: {
      ar: "تعرّف على الخدمات المعروضة حاليًا، وما تتضمنه كل خدمة بشكل عام. القائمة النهائية للعلاجات قابلة للتوسع بعد اعتمادها من العيادة.",
      en: "Explore the services currently listed and what each generally involves. The final treatment list is designed to grow once the clinic confirms it.",
    },
    note: {
      ar: "هذه ليست قائمة كاملة بكل علاجات الأسنان. ستُضاف الخدمات الإضافية عند تأكيدها.",
      en: "This is not a complete list of every dental treatment. Additional services will be added once confirmed.",
    },
  },
  why: {
    eyebrow: { ar: `لماذا ${identity.shortNameAr}؟`, en: `Why ${identity.shortName}?` },
    title: { ar: "تفاصيل صغيرة تصنع فرقًا في زيارتك.", en: "Small details that shape your visit." },
    lead: {
      ar: "رسائل مبنية على انطباعات المرضى عن التجربة داخل العيادة، وتركّز على ما يهم المريض فعلًا: الاستقبال، التواصل، الراحة، والتنظيم.",
      en: "Messaging shaped by patient feedback about the clinic experience, focused on what matters: welcome, communication, comfort and organisation.",
    },
    items: [
      {
        icon: "heart",
        title: { ar: "استقبال ودود", en: "A warm welcome" },
        text: { ar: "فريق يستقبلك بترحيب ويساعدك على الشعور بأنك في مكان مريح من أول زيارة.", en: "A team that welcomes you and helps you feel at ease from your first visit." },
      },
      {
        icon: "message",
        title: { ar: "تواصل واضح", en: "Clear communication" },
        text: { ar: "شرح مبسط لما يحدث وما هي الخيارات، حتى تستطيع اتخاذ قرار وأنت مطمئن.", en: "Straightforward explanations of what is happening and what the options are, so you can decide with confidence." },
      },
      {
        icon: "feather",
        title: { ar: "راحتك أولًا", en: "Your comfort matters" },
        text: { ar: "اهتمام بالتفاصيل التي تجعل تجربة العلاج أقل توترًا وأكثر راحة.", en: "Attention to the details that make treatment feel less stressful and more comfortable." },
      },
      {
        icon: "award",
        title: { ar: "تجربة علاج احترافية", en: "A professional experience" },
        text: { ar: "تعامل منظم ودقيق من الاستشارة الأولى وحتى مناقشة خطة العلاج والمتابعة.", en: "Organised, attentive care from your first consultation through to discussing your plan and follow-up." },
      },
      {
        icon: "sparkle",
        title: { ar: "بيئة نظيفة ومنظمة", en: "A clean, organised space" },
        text: { ar: "مساحة مرتبة تساعد على الشعور بالاطمئنان قبل وأثناء الزيارة.", en: "An organised environment that helps you feel reassured before and during your visit." },
      },
    ] satisfies { icon: string; title: L10n; text: L10n }[],
    note: {
      ar: `الصياغة أعلاه مبنية على انطباعات المرضى عن تجربتهم في ${identity.nameAr}.`,
      en: `The wording above is shaped by patient feedback about the experience at ${identity.name}.`,
    },
    image: "/images/clinic-chair.webp",
    imageAlt: {
      ar: "كرسي أسنان في غرفة علاج بإضاءة طبيعية — صورة توضيحية",
      en: "Dental chair in a treatment room with natural light — representative image",
    },
  },
  doctors: {
    eyebrow: { ar: "أطباؤنا", en: "Our doctors" },
    title:
      lead && doctorCount === 1
        ? { ar: `${lead.name.ar}. فريق يعتني بك.`, en: `${lead.name.en}. A team behind your care.` }
        : { ar: `${arDigits(doctorCount)} أطباء. فريق واحد يعتني بك.`, en: `${doctorCount} doctors. One team behind your care.` },
    lead: {
      ar: `تضم العيادة ${doctorNames("ar")}.${lead?.qualifications ? ` ${lead.name.ar} حاصل على ${lead.qualifications.ar}.` : ""}`,
      en: `The clinic team includes ${doctorNames("en")}.${lead?.qualifications ? ` ${lead.name.en} holds ${lead.qualifications.en}.` : ""}`,
    },
    note: {
      ar: "إطارات الأطباء مؤقتة لحين توفير الصور الرسمية. لم تُضف أي تخصصات أو مؤهلات غير مؤكدة.",
      en: "Doctor frames are placeholders until official portraits are provided. No unconfirmed specialties or qualifications have been added.",
    },
  },
  journey: {
    eyebrow: { ar: "رحلتك معنا", en: "Your patient journey" },
    title: { ar: "زيارتك، خطوة بخطوة.", en: "Your visit, step by step." },
    lead: {
      ar: "مسار بسيط لتبدأ به، من أول تواصل وحتى مناقشة خطة العلاج.",
      en: "A simple path from your first contact to discussing your treatment plan.",
    },
    steps: [
      { title: { ar: "تواصل مع العيادة", en: "Contact the clinic" }, text: { ar: "اتصل أو راسلنا عبر واتساب، أو جهّز طلب موعد من الموقع.", en: "Call, message us on WhatsApp, or prepare an appointment request on the site." } },
      { title: { ar: "حدد موعدك", en: "Schedule your appointment" }, text: { ar: "تتفق مع فريق العيادة على اليوم والوقت المناسبين، ويُؤكد الموعد من جهتهم.", en: "Agree a suitable day and time with the clinic team; the appointment is confirmed on their side." } },
      { title: { ar: "قابل طبيبك", en: "Meet your dentist" }, text: { ar: "يحاورك الطبيب ويفحص أسنانك ويعطي مساحة لأسئلتك.", en: "Your dentist talks with you, examines your teeth and makes room for your questions." } },
      { title: { ar: "ناقش خطة العلاج", en: "Discuss your plan" }, text: { ar: "تفهم الخيارات والخطوات والتكلفة قبل اتخاذ أي قرار.", en: "Understand the options, steps and cost before making any decision." } },
    ] satisfies { title: L10n; text: L10n }[],
    note: {
      ar: "هذه الخطوات توضيحية وقد تختلف إجراءات الحجز بعد اعتمادها من العيادة.",
      en: "These steps are illustrative; booking procedures may differ once confirmed by the clinic.",
    },
  },
  gallery: {
    eyebrow: { ar: "لمحة عن العيادة", en: "A glimpse of the clinic" },
    title: { ar: "مساحة مصممة لراحتك.", en: "A space designed around comfort." },
    lead: {
      ar: "صور توضيحية مؤقتة لأنواع المساحات داخل عيادة الأسنان. ستُستبدل بصور العيادة الحقيقية بعد توفيرها.",
      en: "Temporary representative images of the kinds of spaces found in a dental clinic. They will be replaced with actual clinic photography when available.",
    },
    items: [
      { src: "/images/clinic-room.webp", caption: { ar: "الاستقبال", en: "Reception" }, alt: { ar: "مساحة استقبال عيادة أسنان — صورة توضيحية", en: "Dental clinic reception area — representative image" } },
      { src: "/images/clinic-chair.webp", caption: { ar: "غرف العلاج", en: "Treatment rooms" }, alt: { ar: "غرفة علاج أسنان بكرسي طبي — صورة توضيحية", en: "Dental treatment room with a clinical chair — representative image" } },
      { src: "/images/clinic-interior.webp", caption: { ar: "داخل العيادة", en: "Clinic interior" }, alt: { ar: "تصميم داخلي لعيادة أسنان — صورة توضيحية", en: "Dental clinic interior design — representative image" } },
      { src: "/images/dental-care.webp", caption: { ar: "أدوات وتجهيزات", en: "Equipment" }, alt: { ar: "طبيب أسنان يستخدم أدوات علاج — صورة توضيحية", en: "Dentist using treatment instruments — representative image" } },
      { src: "/images/dentist-working.webp", caption: { ar: "الفريق والرعاية", en: "Team & care" }, alt: { ar: "طبيب أسنان أثناء العمل مع مريض — صورة توضيحية", en: "Dentist at work with a patient — representative image" } },
    ] satisfies { src: string; caption: L10n; alt: L10n }[],
    note: {
      ar: `جميع الصور في هذا القسم توضيحية وليست صورًا فعلية لـ${identity.nameAr}.`,
      en: `All images in this section are representative and are not actual photographs of ${identity.name}.`,
    },
  },
  feedback: {
    eyebrow: { ar: "كلمات المرضى", en: "Patient feedback" },
    title: { ar: "مساحة مخصصة لتجارب المرضى.", en: "A space reserved for patient stories." },
    body: {
      ar: "آراء المرضى يجب أن تكون موثقة وبموافقتهم قبل نشرها. لم تُعتمد أي مراجعات لهذا الموقع بعد، لذلك لا نعرض تقييمات أو أسماء أو أعداد نجوم.",
      en: "Patient reviews should be verified and shared with consent before publication. No reviews have been approved for this website yet, so no testimonials, names or star ratings are displayed.",
    },
    placeholderLabel: { ar: "مساحة محفوظة للآراء المعتمدة", en: "Reserved for approved reviews" },
    placeholderText: {
      ar: "ستظهر هنا مراجعة حقيقية بعد موافقة المريض واعتماد العيادة.",
      en: "A real review will appear here once the patient consents and the clinic approves it.",
    },
    tags: [
      { ar: "مراجعات موثقة فقط", en: "Verified reviews only" },
      { ar: "بموافقة المريض", en: "With patient consent" },
      { ar: "لا تقييمات مُختلقة", en: "No invented ratings" },
    ] satisfies L10n[],
  },
  faq: {
    eyebrow: { ar: "الأسئلة الشائعة", en: "Common questions" },
    title: { ar: "أسئلة قد تدور في ذهنك.", en: "Questions you may be asking." },
    lead: {
      ar: "إجابات عامة عن الحجز والعلاج. لأي تفاصيل تخص حالتك، تواصل مع العيادة مباشرة.",
      en: "General answers about appointments and treatment. For anything specific to your situation, contact the clinic directly.",
    },
  },
  cta: {
    eyebrow: { ar: "الخطوة التالية", en: "Your next step" },
    title: { ar: "جاهز للاهتمام بابتسامتك؟", en: "Ready to look after your smile?" },
    body: {
      ar: "ابدأ بمحادثة بسيطة مع العيادة. يمكنك الاتصال أو إرسال رسالة واتساب، أو تجهيز طلب موعد من الموقع ليصلك تأكيد الفريق.",
      en: "Start with a simple conversation. Call or message on WhatsApp, or prepare an appointment request on the site so the team can confirm it with you.",
    },
    image: "/images/smile.webp",
    imageAlt: {
      ar: "ابتسامة طبيعية — صورة توضيحية",
      en: "A natural smile — representative image",
    },
  },
} as const;
