import type { L10n } from "../i18n/types";
import { leadDoctor, site } from "./site.config";

const { identity, contact, location } = site;

/** Unique opening ranges, so "Sat–Thu 10:00–22:00" can be summarised honestly. */
const hoursRanges = Array.from(
  new Set(site.hours.filter((day) => day.open && day.close).map((day) => `${day.open} – ${day.close}`)),
);

const hoursNote: L10n = hoursRanges.length
  ? {
      ar: `ساعات العمل: ${hoursRanges.join("، ")}. يُرجى الاتصال بالعيادة للتأكد قبل الزيارة.`,
      en: `Working hours: ${hoursRanges.join(", ")}. Please call the clinic to confirm before visiting.`,
    }
  : {
      ar: "مواعيد العمل لم تُعتمد بعد. يُرجى الاتصال بالعيادة للتأكد قبل الزيارة.",
      en: "Working hours have not been confirmed yet. Please call the clinic before visiting.",
    };

export const ui = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    about: { ar: "عن العيادة", en: "About Us" },
    doctors: { ar: "أطباؤنا", en: "Our Doctors" },
    services: { ar: "خدماتنا", en: "Services" },
    faq: { ar: "الأسئلة الشائعة", en: "FAQ" },
    contact: { ar: "تواصل معنا", en: "Contact" },
  } satisfies Record<string, L10n>,
  book: { ar: "احجز موعدك", en: "Book an Appointment" },
  bookNow: { ar: "احجز موعدك الآن", en: "Book your appointment" },
  callNow: { ar: "اتصل الآن", en: "Call the clinic" },
  whatsapp: { ar: "تواصل عبر واتساب", en: "Chat on WhatsApp" },
  whatsappShort: { ar: "واتساب", en: "WhatsApp" },
  directions: { ar: "احصل على الاتجاهات", en: "Get directions" },
  learnMore: { ar: "اعرف المزيد", en: "Learn more" },
  exploreServices: { ar: "استكشف خدماتنا", en: "Explore our services" },
  allServices: { ar: "كل الخدمات", en: "All services" },
  meetDoctors: { ar: "تعرّف على الأطباء", en: "Meet the doctors" },
  readMore: { ar: "اقرأ المزيد", en: "Read more" },
  backHome: { ar: "العودة للرئيسية", en: "Back to home" },
  viewAllFaq: { ar: "كل الأسئلة الشائعة", en: "View all FAQs" },
  contactClinic: { ar: "تواصل مع العيادة", en: "Contact the clinic" },
  bookVisit: { ar: "احجز زيارة", en: "Book a visit" },
  bookWith: { ar: "احجز موعدك", en: "Book an appointment" },
  openInMaps: { ar: "افتح في خرائط جوجل", en: "Open in Google Maps" },
  menu: { ar: "القائمة", en: "Menu" },
  close: { ar: "إغلاق", en: "Close" },
  language: { ar: "تغيير اللغة", en: "Change language" },
  langAr: { ar: "العربية", en: "العربية" },
  langEn: { ar: "EN", en: "EN" },
  skipToContent: { ar: "تجاوز إلى المحتوى", en: "Skip to content" },
  concept: {
    ar: `${identity.nameAr} — ${identity.focus.ar}.`,
    en: `${identity.name} — ${identity.focus.en}.`,
  },
  conceptShort: { ar: identity.nameAr, en: identity.name },
  representativeImage: { ar: "صورة توضيحية", en: "Representative image" },
  photoPlaceholder: { ar: "صورة مؤقتة", en: "Temporary photo" },
  pendingApproval: { ar: "الصورة الرسمية قيد التجهيز", en: "Official portrait to follow" },
  infoPending: { ar: "للتأكيد مع العيادة", en: "Confirm with the clinic" },
  toBeConfirmed: { ar: "يُؤكد مع العيادة", en: "Confirm with the clinic" },
  addressLabel: { ar: "العنوان", en: "Address" },
  phoneLabel: { ar: "الهاتف", en: "Phone" },
  hoursLabel: { ar: "مواعيد العمل", en: "Working hours" },
  hoursNote,
  instagramLabel: { ar: "إنستجرام", en: "Instagram" },
  facebookLabel: { ar: "فيسبوك", en: "Facebook" },
  socialLabel: { ar: "تابع العيادة", en: "Follow the clinic" },
  phoneHint: {
    ar: "اضغط على الرقم للاتصال مباشرة من هاتفك.",
    en: "Tap the number to call directly from your phone.",
  },
  whatsappHint: {
    ar: "سيتم فتح واتساب برسالة جاهزة يمكنك تعديلها قبل الإرسال.",
    en: "WhatsApp will open with a ready-to-send message that you can edit.",
  },
  newTab: { ar: "يفتح في تبويب جديد", en: "Opens in a new tab" },
  footerTagline: identity.tagline,
  footerExplore: { ar: "تصفح الموقع", en: "Explore" },
  footerVisit: { ar: "زيارة العيادة", en: "Visit the clinic" },
  footerContact: { ar: "تواصل معنا", en: "Get in touch" },
  footerNote: {
    ar: "الصور الحالية توضيحية، وصورة الطبيب مؤقتة لحين توفير الصورة الرسمية.",
    en: "Images shown are representative, and the doctor portrait is a placeholder until the official photo is provided.",
  },
  copyright: { ar: `جميع الحقوق محفوظة — ${identity.nameAr}`, en: `All rights reserved — ${identity.name}` },
  breadcrumbHome: { ar: "الرئيسية", en: "Home" },
  ratingNotPublished: { ar: "لا توجد تقييمات منشورة", en: "No reviews published yet" },
  requiredField: { ar: "هذا الحقل مطلوب", en: "This field is required" },
  invalidPhone: {
    ar: `أدخل رقم هاتف مصري صحيح، مثال: ${contact.phoneDisplay}`,
    en: `Enter a valid Egyptian phone number, e.g. ${contact.phoneDisplay}`,
  },
  form: {
    name: { ar: "اسم المريض", en: "Patient name" },
    namePlaceholder: { ar: "اكتب اسمك بالكامل", en: "Your full name" },
    phone: { ar: "رقم الهاتف", en: "Phone number" },
    phonePlaceholder: { ar: "01X XXXX XXXX", en: "01X XXXX XXXX" },
    treatment: { ar: "الخدمة المفضلة", en: "Preferred treatment" },
    treatmentPlaceholder: { ar: "اختر الخدمة", en: "Select a treatment" },
    notSure: { ar: "غير متأكد / استشارة عامة", en: "Not sure / general enquiry" },
    doctor: { ar: "الطبيب المفضل (اختياري)", en: "Preferred doctor (optional)" },
    anyDoctor: { ar: "أي طبيب متاح", en: "Any available doctor" },
    date: { ar: "التاريخ المفضل", en: "Preferred date" },
    message: { ar: "رسالة إضافية (اختياري)", en: "Additional message (optional)" },
    messagePlaceholder: {
      ar: "أخبرنا بأي تفاصيل تساعدنا، مثل الوقت المفضل للزيارة.",
      en: "Tell us anything helpful, such as your preferred time of visit.",
    },
    submit: { ar: "إرسال الطلب عبر واتساب", en: "Send request via WhatsApp" },
    submitting: { ar: "جارٍ تجهيز الرسالة…", en: "Preparing your message…" },
    requiredHint: { ar: "الحقول المعلّمة بـ * مطلوبة.", en: "Fields marked * are required." },
    phoneHelp: {
      ar: "نستخدم رقمك للتواصل بشأن هذا الطلب فقط.",
      en: "We use your number only to respond to this request.",
    },
    privacy: {
      ar: "بالمتابعة، سيتم فتح واتساب برسالة تحتوي على بياناتك. لا يتم إرسال أي شيء من الموقع نفسه.",
      en: "By continuing, WhatsApp will open with your details filled in. Nothing is sent by the website itself.",
    },
    successTitle: { ar: "طلبك جاهز في واتساب", en: "Your request is ready in WhatsApp" },
    successBody: {
      ar: "افتح واتساب وأرسل الرسالة الجاهزة للعيادة. الموعد غير مؤكد إلا بعد رد العيادة وتأكيده.",
      en: "Open WhatsApp and send the prepared message to the clinic. Your appointment is not confirmed until the clinic replies.",
    },
    successAction: { ar: "فتح واتساب وإرسال الطلب", en: "Open WhatsApp and send" },
    editRequest: { ar: "تعديل البيانات", en: "Edit details" },
    failure: {
      ar: "تعذر تجهيز رسالة واتساب. يمكنك الاتصال بالعيادة مباشرة.",
      en: "We couldn't prepare the WhatsApp message. Please call the clinic instead.",
    },
    demoNotice: {
      ar: "هذا النموذج تجريبي ولا يرسل البيانات إلى خادم. يقوم فقط بتجهيز رسالة واتساب لتأكيد الطلب مع العيادة.",
      en: "This is a demo form with no server connection. It prepares a WhatsApp message so the clinic can confirm your request.",
    },
    consent: {
      ar: "أوافق على استخدام بياناتي للتواصل معي بخصوص طلبي.",
      en: "I agree to be contacted about this request.",
    },
    consentError: {
      ar: "يرجى الموافقة قبل متابعة الطلب.",
      en: "Please agree before continuing.",
    },
    selectTreatmentError: { ar: "يرجى اختيار الخدمة.", en: "Please choose a treatment." },
    dateError: { ar: "يرجى اختيار تاريخ اليوم أو تاريخ لاحق.", en: "Please choose today or a later date." },
  },
  branchArea: { ar: location.area.ar, en: location.area.en },
  heroCare: { ar: "رعاية باهتمام شخصي", en: "Care that feels personal" },
  heroCareSub: { ar: "راحتك في كل خطوة", en: "Your comfort at every step" },
  whyArea: { ar: "موقع العيادة", en: "Clinic location" },
  leadDoctorName: leadDoctor?.name ?? { ar: "", en: "" },
} as const;
