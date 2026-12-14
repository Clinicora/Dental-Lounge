/**
 * ─────────────────────────────────────────────────────────────
 *  ONE FILE PER CLINIC.
 *  Everything below is clinic-specific text and facts. Every page,
 *  heading, SEO tag, FAQ answer and WhatsApp message is generated
 *  from this object — do not edit the other files to rebrand a site.
 * ─────────────────────────────────────────────────────────────
 *  Generate this file instead of typing it:
 *    bun run new-clinic <clinic.json|clinic.txt> ../Clinic Folder
 * ─────────────────────────────────────────────────────────────
 */

export type Tr = { ar: string; en: string };

export interface DoctorSeed {
  id: string;
  name: Tr;
  initials: string;
  tone?: "navy" | "blue" | "sky";
  /** Leave undefined when the clinic has not confirmed it. */
  specialty?: Tr;
  bio?: Tr;
  qualifications?: Tr;
  fullNamePending?: boolean;
}

export interface ReviewSeed {
  name: string;
  date: Tr;
  text: Tr;
}

export interface BranchSeed {
  name: Tr;
  address: Tr;
  phone: string;
}

export const site = {
  slug: "dental-lounge",

  identity: {
    name: "Dental Lounge",
    nameAr: "دينتال لاونج",
    shortName: "Dental Lounge",
    shortNameAr: "دينتال لاونج",
    logoSub: { ar: "تجميل الأسنان", en: "Cosmetic Dentistry" } as Tr,
    logoImage: "/images/logo.jpg",
    category: { ar: "طبيب أسنان تجميلي", en: "Cosmetic dentist" } as Tr,
    focus: { ar: "تجميل الأسنان وعلاجها", en: "Cosmetic & general dentistry" } as Tr,
    heroAccent: { ar: "رعاية أسنان استثنائية.", en: "exceptional dental care." } as Tr,
    heroLead: null as Tr | null,
    tagline: { ar: "رعاية أسنان استثنائية في اللوران، الإسكندرية.", en: "Exceptional dental care in Louran, Alexandria." } as Tr,
    credit: { ar: "موقع العيادة", en: "Clinic website" } as Tr,
    about: {
      ar: ["دينتال لاونج تقدّم رعاية أسنان استثنائية في مكان هادئ وحديث في اللوران، الإسكندرية.", "من الفحص الدوري والتنظيف إلى التيجان وتجميل الأسنان، كل زيارة تبدأ بشرح واضح لما تحتاجه ولماذا."],
      en: ["Dental Lounge provides exceptional dental care in a calm, modern setting in Louran, Alexandria.", "From routine check-ups and cleaning to crowns and cosmetic dentistry, every visit starts with a clear explanation of what you need and why."],
    } as { ar: string[]; en: string[] },
    highlights: [{ ar: "تجميل الأسنان", en: "Cosmetic dentistry" }, { ar: "استفسارات عبر الهاتف وواتساب", en: "Enquiries by phone & WhatsApp" }, { ar: "موقع بالعربية والإنجليزية", en: "Website in Arabic and English" }] as Tr[],
  },

  contact: {
    phoneDisplay: "012 88788037",
    phoneE164: "+201288788037",
    whatsappNumber: "201288788037",
    whatsappBaseUrl: "",
    googleReviewsUrl: "",
    email: "",
    website: "",
  },

  social: {
    facebook: "https://www.facebook.com/dentallounge.alex",
    instagram: "",
    tiktok: "",
    linktree: "",
  },

  location: {
    address: { ar: "696 شارع الحرية، اللوران، شقة 203، الإسكندرية، مصر", en: "696 Horreya street, Louran, Flat 203, Alexandria, Egypt" } as Tr,
    area: { ar: "اللوران، الإسكندرية", en: "Louran, Alexandria" } as Tr,
    mapsEmbedUrl: "",
    mapsQuery: "Dental Lounge, 696 Horreya street, Louran, Alexandria, Egypt",
    coordinates: { lat: 31.246276, lng: 29.973897 },
    branches: [] as BranchSeed[],
  },

  hours: [] as { day: Tr; open: string; close: string }[],

  rating: null as { value: number; count: number } | null,
  recommend: null as Tr | null,
  stats: null as Tr[] | null,

  leadDoctorId: "lead" as string | null,

  doctors: [
    { id: "lead", name: { ar: "طبيب العيادة", en: "Clinic dentist" }, initials: "CD", tone: "navy", fullNamePending: true },
  ] as DoctorSeed[],

  reviews: [
    { name: "Ahmed Hassan", date: { ar: "منذ ٣ أشهر", en: "3 months ago" }, text: { ar: "احترافية عالية والمكان نظيف جدًا. شرحوا كل شيء قبل البدء.", en: "Very professional and the place is spotless. Explained everything before starting." } },
    { name: "Mariam Adel", date: { ar: "منذ أسبوعين", en: "2 weeks ago" }, text: { ar: "أفضل تجربة أسنان في الإسكندرية. تنظيف بدون ألم ونصيحة صادقة.", en: "Best dental experience in Alexandria. Painless cleaning and honest advice." } },
    { name: "Youssef Ibrahim", date: { ar: "منذ سنة", en: "a year ago" }, text: { ar: "فريق ممتاز والميعاد كان في وقته. أنصح به بشدة.", en: "Great team, appointment was on time. Highly recommended." } },
  ] as ReviewSeed[],

  services: ["dental-fillings", "deep-cleaning", "dental-cleaning", "dental-crowns", "cosmetic-dentistry"] as string[],
} as const;

/* ── Derived helpers (no need to edit) ─────────────────────────────────── */

export const leadDoctor =
  site.doctors.find((doctor) => doctor.id === site.leadDoctorId) ?? site.doctors[0] ?? null;

export const phoneTel = `tel:${site.contact.phoneE164}`;
export const whatsappNumber = site.contact.whatsappNumber;
export const whatsappBaseUrl =
  site.contact.whatsappBaseUrl || `https://wa.me/${site.contact.whatsappNumber}`;

/** "Dr. X, Dr. Y and Dr. Z" — names only, never invented credentials. */
export function doctorNames(lang: "ar" | "en") {
  const names = site.doctors.map((doctor) => doctor.name[lang]);
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(lang === "ar" ? "، " : ", ")}${lang === "ar" ? " و" : " and "}${names[names.length - 1]}`;
}

export const doctorCount = site.doctors.length;
export const serviceCount = site.services.length;
export const branchCount = site.location.branches.length;
