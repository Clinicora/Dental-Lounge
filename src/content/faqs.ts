import type { L10n } from "../i18n/types";
import { site } from "./site.config";
import { services } from "./services";
import { ui } from "./ui";

export interface FaqItem {
  id: string;
  q: L10n;
  a: L10n;
}

export interface FaqCategory {
  id: string;
  icon: "calendar" | "tooth" | "heart" | "pin";
  title: L10n;
  lead: L10n;
  items: FaqItem[];
}

const { identity, contact, location, social } = site;

const serviceNames = {
  ar: services.map((service) => service.title.ar),
  en: services.map((service) => service.title.en),
};

const joinList = (items: string[], lang: "ar" | "en") =>
  items.length <= 1
    ? items[0] ?? ""
    : `${items.slice(0, -1).join(lang === "ar" ? "، " : ", ")}${lang === "ar" ? " و" : " and "}${items[items.length - 1]}`;

const socialChannels: L10n[] = [
  social.instagram ? { ar: "إنستجرام", en: "Instagram" } : null,
  social.facebook ? { ar: "فيسبوك", en: "Facebook" } : null,
  social.tiktok ? { ar: "تيك توك", en: "TikTok" } : null,
].filter(Boolean) as L10n[];

export const faqCategories: FaqCategory[] = [
  {
    id: "appointments",
    icon: "calendar",
    title: { ar: "المواعيد", en: "Appointments" },
    lead: { ar: "كيف تحجز، وماذا تتوقع قبل الزيارة.", en: "How to book and what to expect before your visit." },
    items: [
      {
        id: "appointment-booking",
        q: { ar: `كيف أحجز موعدًا في ${identity.nameAr}؟`, en: `How do I book an appointment at ${identity.name}?` },
        a: {
          ar: `يمكنك الاتصال بالعيادة على ${contact.phoneDisplay} أو مراسلتها عبر واتساب. يمكنك أيضًا تعبئة نموذج طلب الموعد في الموقع، لكنه لا يرسل البيانات إلى خادم؛ بل يجهّز رسالة واتساب تحتوي على تفاصيل طلبك. الموعد يُعد مؤكدًا فقط بعد رد العيادة وتأكيدها.`,
          en: `Call the clinic on ${contact.phoneDisplay} or message via WhatsApp. You can also fill in the appointment request form on this site, but it does not send data to a server; it prepares a WhatsApp message with your details. An appointment is only confirmed once the clinic replies and confirms it.`,
        },
      },
      {
        id: "appointment-choose-doctor",
        q: { ar: "هل يمكنني اختيار طبيب معين؟", en: "Can I request a specific doctor?" },
        a: {
          ar: "يمكنك ذكر الطبيب المفضل عند التواصل مع العيادة. يوضح لك الفريق إمكانية ذلك حسب المواعيد المتاحة، ولا يمكن ضمان طبيب معين قبل تأكيد الحجز.",
          en: "You can mention your preferred doctor when contacting the clinic. The team will let you know what is possible based on availability; a specific doctor cannot be guaranteed before booking is confirmed.",
        },
      },
      {
        id: "appointment-walkin",
        q: { ar: "هل أستطيع الحضور بدون موعد مسبق؟", en: "Can I walk in without an appointment?" },
        a: {
          ar: "لم تُعتمد سياسة الزيارات بدون موعد بعد. يُفضّل الاتصال بالعيادة أولًا للتأكد من إمكانية استقبالك في الوقت الذي يناسبك.",
          en: "The clinic's walk-in policy has not been confirmed yet. It is best to call first to check whether you can be seen at a suitable time.",
        },
      },
      {
        id: "appointment-reschedule",
        q: { ar: "ماذا أفعل إذا احتجت لتغيير أو إلغاء الموعد؟", en: "What if I need to change or cancel my appointment?" },
        a: {
          ar: "تواصل مع العيادة في أقرب وقت عبر الهاتف أو واتساب. ستوضح لك سياسة التغيير أو الإلغاء الحالية، إذ لم تُنشر هذه السياسة على الموقع.",
          en: "Contact the clinic as soon as possible by phone or WhatsApp. The team will explain the current rescheduling or cancellation policy, as it has not been published on this site.",
        },
      },
    ],
  },
  {
    id: "treatments",
    icon: "tooth",
    title: { ar: "العلاجات", en: "Dental treatments" },
    lead: { ar: "معلومات عامة عن الخدمات والعلاج.", en: "General information about services and treatment." },
    items: [
      {
        id: "treatment-full-list",
        q: { ar: "هل الخدمات المعروضة هي كل خدمات العيادة؟", en: "Are the listed services the clinic's full treatment list?" },
        a: {
          ar: `لا. صفحة الخدمات تعرض الخدمات المتاحة لدينا حاليًا فقط، وهي: ${joinList(serviceNames.ar, "ar")}. القائمة الكاملة للعلاجات لم تُعتمد بعد، وستُضاف خدمات أخرى عند تأكيدها.`,
          en: `No. The services page shows only the treatments currently supplied for this project: ${joinList(serviceNames.en, "en")}. The complete treatment list has not been confirmed yet and more services will be added when approved.`,
        },
      },
      {
        id: "treatment-pain",
        q: { ar: "هل العلاج مؤلم؟", en: "Will treatment hurt?" },
        a: {
          ar: "يهدف فريق العيادة إلى جعل التجربة مريحة، ويُستخدم التخدير المناسب عند الحاجة حسب الإجراء. أخبر طبيبك بأي قلق أو حساسية قبل بدء العلاج لتتم مناقشة الخيارات.",
          en: "The clinic team aims to make your experience comfortable, and appropriate numbing is used when needed for the procedure. Tell your dentist about any anxiety or sensitivity before treatment starts so the options can be discussed.",
        },
      },
      {
        id: "treatment-cost",
        q: { ar: "كم تكلفة العلاج؟", en: "How much does treatment cost?" },
        a: {
          ar: "الأسعار غير منشورة على الموقع لأنها تعتمد على الفحص وخطة العلاج. تواصل مع العيادة للحصول على تفاصيل التكلفة بعد تقييم حالتك.",
          en: "Prices are not published on this site because they depend on an examination and your treatment plan. Contact the clinic for cost details after your situation has been assessed.",
        },
      },
      {
        id: "treatment-children",
        q: { ar: "هل تستقبل العيادة الأطفال؟", en: "Does the clinic treat children?" },
        a: {
          ar: "هذه المعلومة لم تُؤكد بعد. يُرجى التواصل مع العيادة مباشرة للاستفسار عن الأعمار التي يستقبلها الفريق.",
          en: "This has not been confirmed yet. Please contact the clinic directly to ask about the ages the team treats.",
        },
      },
      {
        id: "treatment-availability",
        q: { ar: "هل تتوفر خدمات مثل التقويم أو زراعة الأسنان؟", en: "Are treatments such as braces or implants available?" },
        a: {
          ar: "القائمة الكاملة للعلاجات لم تُعتمد بعد، لذلك لا يمكن تأكيد توفر خدمات محددة خارج الخدمات المعروضة. اسأل العيادة مباشرة عن أي علاج يهمك.",
          en: "The complete treatment list has not been confirmed, so specific services beyond those shown cannot be confirmed. Ask the clinic directly about any treatment you are interested in.",
        },
      },
    ],
  },
  {
    id: "patient-care",
    icon: "heart",
    title: { ar: "رعاية المريض", en: "Patient care" },
    lead: { ar: "ما يساعدك على الشعور بالراحة والاستعداد.", en: "What helps you feel comfortable and prepared." },
    items: [
      {
        id: "care-anxiety",
        q: { ar: "أشعر بالتوتر من زيارة طبيب الأسنان. ماذا أفعل؟", en: "I feel anxious about visiting the dentist. What can I do?" },
        a: {
          ar: "أخبر فريق العيادة قبل موعدك بأنك متوتر. يمكنهم شرح ما سيحدث والاستماع لأسئلتك. الخيارات المتاحة لتخفيف القلق تختلف حسب الحالة، ويمكن مناقشتها مع الطبيب.",
          en: "Tell the clinic team before your appointment that you feel nervous. They can explain what will happen and listen to your questions. Options for easing anxiety vary by situation and can be discussed with your dentist.",
        },
      },
      {
        id: "care-advice",
        q: { ar: "هل يمكنني الحصول على نصيحة دون زيارة؟", en: "Can I get advice without visiting?" },
        a: {
          ar: "يمكن لفريق العيادة الإجابة على أسئلة عامة عبر الهاتف أو واتساب، لكن تشخيص الحالة أو تحديد علاج يتطلب فحصًا حضوريًا. لا يعتمد هذا الموقع نصيحة طبية شخصية.",
          en: "The clinic team can answer general questions by phone or WhatsApp, but diagnosing a condition or recommending treatment requires an in-person examination. This website does not provide personal medical advice.",
        },
      },
      {
        id: "care-bring",
        q: { ar: "ماذا أحتاج أن أحضر معي؟", en: "What should I bring with me?" },
        a: {
          ar: "لم تُنشر متطلبات الزيارة رسميًا بعد. اسأل العيادة عند الحجز عما تحتاج إحضاره، مثل أي تقارير أو صور أشعة سابقة إن وجدت.",
          en: "The clinic's visit requirements have not been officially published yet. Ask when booking what you should bring, such as any previous reports or X-rays you may have.",
        },
      },
      {
        id: "care-accessibility",
        q: { ar: "هل العيادة مناسبة لذوي الاحتياجات الخاصة؟", en: "Is the clinic accessible for people with additional needs?" },
        a: {
          ar: "لم تُؤكد تفاصيل إمكانية الوصول بعد. تواصل مع العيادة لشرح احتياجك وسيساعدك الفريق في معرفة ما يمكن ترتيبه.",
          en: "Accessibility details have not been confirmed yet. Contact the clinic to explain your needs and the team can help you understand what can be arranged.",
        },
      },
    ],
  },
  {
    id: "clinic-info",
    icon: "pin",
    title: { ar: "معلومات العيادة", en: "Clinic information" },
    lead: { ar: "العنوان والتواصل والمعلومات المتاحة.", en: "Address, contact details and available information." },
    items: [
      {
        id: "clinic-location",
        q: { ar: `أين تقع ${identity.nameAr}؟`, en: `Where is ${identity.name} located?` },
        a: {
          ar: `${location.address.ar} يمكنك فتح العنوان مباشرة في خرائط جوجل من صفحة التواصل.`,
          en: `${location.address.en} You can open the address directly in Google Maps from the contact page.`,
        },
      },
      {
        id: "clinic-phone",
        q: { ar: "كيف أتواصل مع العيادة؟", en: "How can I contact the clinic?" },
        a: {
          ar: `الهاتف: ${contact.phoneDisplay}. يمكنك الاتصال أو استخدام واتساب على الرقم نفسه.${socialChannels.length ? ` تجد أيضًا ${joinList(socialChannels.map((channel) => channel.ar), "ar")} في صفحة التواصل وتذييل الموقع.` : ""}`,
          en: `Phone: ${contact.phoneDisplay}. You can call or use WhatsApp on the same number.${socialChannels.length ? ` ${joinList(socialChannels.map((channel) => channel.en), "en")} links are also available on the contact page and in the site footer.` : ""}`,
        },
      },
      {
        id: "clinic-hours",
        q: { ar: "ما هي مواعيد عمل العيادة؟", en: "What are the clinic's working hours?" },
        a: site.hours.some((day) => day.open)
          ? {
              ar: `${ui.hoursNote.ar} تُنشر المواعيد بالتفصيل عند تأكيدها.`,
              en: `${ui.hoursNote.en} Exact opening times are published once confirmed.`,
            }
          : {
              ar: "مواعيد العمل لم تُعتمد ولم تُنشر بعد. يُرجى الاتصال بالعيادة أو مراسلتها عبر واتساب للتأكد من المواعيد قبل الزيارة.",
              en: "Working hours have not been confirmed or published yet. Please call or message the clinic on WhatsApp to check before visiting.",
            },
      },
      {
        id: "clinic-booking-online",
        q: { ar: "هل يمكنني الحجز من الموقع؟", en: "Can I book through the website?" },
        a: {
          ar: "الموقع يجهّز لك رسالة واتساب ببيانات طلبك، لكنه لا يؤكد الحجز بنفسه. أرسل الرسالة وسيساعدك فريق العيادة في تحديد الموعد المناسب.",
          en: "The site prepares a WhatsApp message with your request details, but it does not confirm the booking itself. Send the message and the clinic team will help you arrange a suitable time.",
        },
      },
    ],
  },
];

/** Questions chosen for the homepage preview. */
export const homeFaqIds = ["appointment-booking", "treatment-full-list", "treatment-cost", "clinic-hours"];

export const allFaqs = faqCategories.flatMap((category) => category.items);
export const homeFaqs = homeFaqIds
  .map((id) => allFaqs.find((item) => item.id === id))
  .filter((item): item is FaqItem => Boolean(item));

export const faqPage = {
  eyebrow: { ar: "الأسئلة الشائعة", en: "FAQ" },
  title: { ar: "إجابات واضحة قبل زيارتك.", en: "Clear answers before your visit." },
  lead: {
    ar: "جمعنا أكثر الأسئلة التي تهم المرضى عن المواعيد والعلاجات والرعاية ومعلومات العيادة. الإجابات عامة، وأي تفاصيل جديدة تُضاف بعد تأكيدها.",
    en: "We gathered the questions patients ask most about appointments, treatments, care and clinic details. Answers are general, and new details will be added once confirmed.",
  },
  note: {
    ar: "لا تتضمن هذه الصفحة أسعارًا أو سياسات غير مؤكدة. تواصل مع العيادة للحصول على إجابة تخص حالتك.",
    en: "This page does not include unconfirmed prices or policies. Contact the clinic for an answer about your specific situation.",
  },
  stillTitle: { ar: "لم تجد إجابتك؟", en: "Still have a question?" },
  stillBody: {
    ar: "فريق العيادة يمكنه مساعدتك في تفاصيل المواعيد والخدمات. تواصل معهم مباشرة عبر الهاتف أو واتساب.",
    en: "The clinic team can help with appointment and service details. Reach them directly by phone or WhatsApp.",
  },
} as const;
