import { Link } from "@tanstack/react-router";
import type { Doctor } from "../content/doctors";

import { useTr } from "../i18n/useLanguage";
import { DirArrow } from "./Arrow";
import { DoctorPortrait } from "./DoctorPortrait";

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const tr = useTr();
  return (
    <article className="doctor-card">
      <DoctorPortrait doctor={doctor} />
      <div className="doctor-card__body">
        <h3>{tr(doctor.name)}</h3>
        <p className="doctor-card__pending">{tr(doctor.specialty)}</p>
        <Link to="/dentists" hash={doctor.id} className="text-link">
          {tr({ ar: "الملف الشخصي", en: "View profile" })}
          <DirArrow size={16} />
        </Link>
      </div>
    </article>
  );
}
