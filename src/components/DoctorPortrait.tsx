import type { Doctor } from "../content/doctors";
import { doctorPlaceholders } from "../content/doctors";
import { useTr } from "../i18n/useLanguage";
import { ToothIcon } from "./icons";

export function DoctorPortrait({ doctor, large = false }: { doctor: Doctor; large?: boolean }) {
  const tr = useTr();
  return (
    <div className={`doctor-portrait doctor-portrait--${doctor.tone} ${large ? "doctor-portrait--large" : ""}`}>
      <div className="doctor-portrait__rings" aria-hidden="true"><span /><span /><span /></div>
      <svg className="doctor-portrait__figure" viewBox="0 0 200 220" aria-hidden="true">
        <circle cx="100" cy="78" r="38" />
        <path d="M28 208c3-48 31-76 72-76s69 28 72 76" />
      </svg>
      <span className="doctor-portrait__initials" aria-hidden="true">{doctor.initials}</span>
      <ToothIcon className="doctor-portrait__tooth" width={17} height={17} />
      <span className="doctor-portrait__tag">{tr(doctorPlaceholders.photo)}</span>
    </div>
  );
}
