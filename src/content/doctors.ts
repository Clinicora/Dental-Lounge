import type { L10n } from "../i18n/types";
import { doctorNames, leadDoctor, site } from "./site.config";

export interface Doctor {
  id: string;
  name: L10n;
  initials: string;
  tone: "navy" | "blue" | "sky";
  fullNamePending: boolean;
  specialty: L10n;
  bio: L10n;
  qualifications: L10n;
  /** True when the clinic supplied specialty/bio/qualifications. */
  hasProfile: boolean;
}

export const doctorPlaceholders = {
  specialty: {
    ar: "التخصص سيُضاف بعد اعتماد العيادة",
    en: "Specialty to be added once confirmed by the clinic",
  },
  bio: {
    ar: "نبذة الطبيب ومجالات اهتمامه ستُضاف هنا بعد تزويدنا بالمعلومات المؤكدة من العيادة.",
    en: "This doctor's biography and areas of focus will be added once the clinic provides confirmed information.",
  },
  qualifications: {
    ar: "المؤهلات والشهادات غير متوفرة حاليًا، وستُضاف بعد اعتمادها.",
    en: "Qualifications and certifications are not currently available and will be added once approved.",
  },
  photo: {
    ar: "صورة الطبيب الرسمية لم تُوفَّر بعد. هذا إطار مؤقت قابل للاستبدال.",
    en: "An official portrait has not been provided yet. This is a replaceable placeholder frame.",
  },
  profileBadge: {
    ar: "الصورة قيد التجهيز",
    en: "Portrait to follow",
  },
} satisfies Record<string, L10n>;

const tones: Doctor["tone"][] = ["navy", "blue", "sky"];

export const doctors: Doctor[] = site.doctors.map((doctor, index) => {
  const hasProfile = Boolean(doctor.specialty || doctor.bio || doctor.qualifications);
  return {
    id: doctor.id,
    name: doctor.name,
    initials: doctor.initials,
    tone: doctor.tone ?? tones[index % tones.length],
    fullNamePending: doctor.fullNamePending ?? false,
    specialty: doctor.specialty ?? doctorPlaceholders.specialty,
    bio: doctor.bio ?? doctorPlaceholders.bio,
    qualifications: doctor.qualifications ?? doctorPlaceholders.qualifications,
    hasProfile,
  };
});

export const anyProfile = doctors.some((doctor) => doctor.hasProfile);
export const teamIsSingleDoctor = doctors.length === 1;

export const teamIntro: L10n<string[]> = {
  ar: [
    `${site.identity.nameAr} ${leadDoctor ? `يقوده ${leadDoctor.name.ar}` : "يضم فريقًا طبيًا"}${leadDoctor?.qualifications ? `، ${leadDoctor.qualifications.ar}` : ""}${leadDoctor?.specialty ? `، ومتخصص في ${leadDoctor.specialty.ar}` : ""}.`,
    `مع ${doctorNames("ar")} فريق طبي متخصص يرافقك في كل خطوة، من التقييم وشرح خطة العلاج، حتى المتابعة بعد العلاج.`,
  ],
  en: [
    `${site.identity.name} is ${leadDoctor ? `led by ${leadDoctor.name.en}` : "run by a medical team"}${leadDoctor?.qualifications ? `, ${leadDoctor.qualifications.en}` : ""}${leadDoctor?.specialty ? `, specializing in ${leadDoctor.specialty.en}` : ""}.`,
    `With ${doctorNames("en")} and a specialized team at every step — from assessment and explaining your treatment plan, through to follow-up after treatment.`,
  ],
};
