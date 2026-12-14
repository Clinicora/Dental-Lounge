import { useMemo, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Phone } from "lucide-react";
import { clinic } from "../content/clinic";
import { doctors } from "../content/doctors";
import { site } from "../content/site.config";
import { services } from "../content/services";
import { ui } from "../content/ui";
import { useLanguage, useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { WhatsAppIcon } from "./icons";

interface FormState {
  name: string;
  phone: string;
  treatment: string;
  doctor: string;
  date: string;
  message: string;
  consent: boolean;
}

type FieldName = keyof FormState;
type FormErrors = Partial<Record<FieldName, string>>;

const emptyForm: FormState = {
  name: "",
  phone: "",
  treatment: "",
  doctor: "",
  date: "",
  message: "",
  consent: false,
};

function todayIso() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function normalizeEgyptianPhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0020")) digits = digits.slice(2);
  if (digits.startsWith("20") && digits.length === 12) digits = digits.slice(2);
  if (/^1[0125]\d{8}$/.test(digits)) digits = `0${digits}`;
  return digits;
}

export function BookingForm({ id }: { id?: string }) {
  const tr = useTr();
  const { lang } = useLanguage();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const minDate = useMemo(() => todayIso(), []);

  function update<K extends FieldName>(field: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validate() {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = tr(ui.requiredField);
    if (!normalizeEgyptianPhone(form.phone).match(/^01[0125]\d{8}$/)) next.phone = tr(ui.invalidPhone);
    if (!form.treatment) next.treatment = tr(ui.form.selectTreatmentError);
    if (form.date && form.date < minDate) next.date = tr(ui.form.dateError);
    if (!form.consent) next.consent = tr(ui.form.consentError);
    return next;
  }

  function buildMessage() {
    const treatmentLabel =
      form.treatment === "general"
        ? tr(ui.form.notSure)
        : tr(services.find((service) => service.slug === form.treatment)?.title ?? ui.form.notSure);

    const doctorLabel =
      form.doctor && form.doctor !== "any"
        ? tr(doctors.find((doctor) => doctor.id === form.doctor)?.name ?? { ar: "", en: "" })
        : tr(ui.form.anyDoctor);

    let dateLabel = "";
    if (form.date) {
      const date = new Date(`${form.date}T00:00:00`);
      dateLabel = new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-GB", { dateStyle: "full" }).format(date);
    }

    const lines =
      lang === "ar"
        ? [
            `مرحباً ${site.identity.nameAr}، أود تجهيز طلب موعد.`,
            `الاسم: ${form.name.trim()}`,
            `رقم الهاتف: ${form.phone.trim()}`,
            `الخدمة المفضلة: ${treatmentLabel}`,
            `الطبيب المفضل: ${doctorLabel}`,
            dateLabel ? `التاريخ المفضل: ${dateLabel}` : "التاريخ المفضل: بدون تحديد",
            form.message.trim() ? `ملاحظات: ${form.message.trim()}` : "",
          ]
        : [
            `Hello ${site.identity.name}, I would like to prepare an appointment request.`,
            `Name: ${form.name.trim()}`,
            `Phone: ${form.phone.trim()}`,
            `Preferred treatment: ${treatmentLabel}`,
            `Preferred doctor: ${doctorLabel}`,
            dateLabel ? `Preferred date: ${dateLabel}` : "Preferred date: flexible",
            form.message.trim() ? `Notes: ${form.message.trim()}` : "",
          ];

    return lines.filter(Boolean).join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = (["name", "phone", "treatment", "date", "consent"] as FieldName[]).find((field) => nextErrors[field]);
      if (firstField) {
        window.requestAnimationFrame(() => {
          document.getElementById(`booking-${firstField}`)?.focus();
        });
      }
      return;
    }

    const url = whatsappUrl(buildMessage());
    setReadyUrl(url);
    const popup = window.open(url, "_blank");
    if (popup) popup.opener = null;
  }

  if (readyUrl) {
    return (
      <div className="booking-success" id={id} aria-live="polite">
        <span className="booking-success__icon"><CheckCircle2 size={34} aria-hidden="true" /></span>
        <h3>{tr(ui.form.successTitle)}</h3>
        <p>{tr(ui.form.successBody)}</p>
        <a href={readyUrl} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block">
          <WhatsAppIcon width={18} height={18} />
          {tr(ui.form.successAction)}
        </a>
        <a href={CLINIC_PHONE_TEL} className="btn btn--outline btn--block">
          <Phone size={17} aria-hidden="true" />
          {tr(ui.callNow)} — <span dir="ltr">{clinic.phoneDisplay}</span>
        </a>
        <button type="button" className="booking-success__edit" onClick={() => setReadyUrl(null)}>
          {tr(ui.form.editRequest)}
        </button>
        <p className="booking-success__note">{tr(ui.form.demoNotice)}</p>
      </div>
    );
  }

  return (
    <div className="booking-form-wrap" id={id}>
      <div className="form-callout">
        <AlertCircle size={19} aria-hidden="true" />
        <p>{tr(ui.form.demoNotice)}</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className={`field ${errors.name ? "has-error" : ""}`}>
            <label htmlFor="booking-name">{tr(ui.form.name)} <span className="req" aria-hidden="true">*</span></label>
            <input
              id="booking-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder={tr(ui.form.namePlaceholder)}
              aria-required="true"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
            {errors.name && <p className="field__error" id="error-name"><AlertCircle size={14} aria-hidden="true" />{errors.name}</p>}
          </div>

          <div className={`field ${errors.phone ? "has-error" : ""}`}>
            <label htmlFor="booking-phone">{tr(ui.form.phone)} <span className="req" aria-hidden="true">*</span></label>
            <input
              id="booking-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              value={form.phone}
              onChange={(event) => update("phone", event.target.value)}
              placeholder={tr(ui.form.phonePlaceholder)}
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "error-phone phone-help" : "phone-help"}
            />
            {errors.phone ? (
              <p className="field__error" id="error-phone"><AlertCircle size={14} aria-hidden="true" />{errors.phone}</p>
            ) : (
              <p className="field__hint" id="phone-help">{tr(ui.form.phoneHelp)}</p>
            )}
          </div>

          <div className={`field ${errors.treatment ? "has-error" : ""}`}>
            <label htmlFor="booking-treatment">{tr(ui.form.treatment)} <span className="req" aria-hidden="true">*</span></label>
            <select
              id="booking-treatment"
              name="treatment"
              value={form.treatment}
              onChange={(event) => update("treatment", event.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.treatment)}
              aria-describedby={errors.treatment ? "error-treatment" : undefined}
            >
              <option value="">{tr(ui.form.treatmentPlaceholder)}</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>{tr(service.title)}</option>
              ))}
              <option value="general">{tr(ui.form.notSure)}</option>
            </select>
            {errors.treatment && <p className="field__error" id="error-treatment"><AlertCircle size={14} aria-hidden="true" />{errors.treatment}</p>}
          </div>

          <div className="field">
            <label htmlFor="booking-doctor">{tr(ui.form.doctor)}</label>
            <select id="booking-doctor" name="doctor" value={form.doctor} onChange={(event) => update("doctor", event.target.value)}>
              <option value="">{tr(ui.form.anyDoctor)}</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>{tr(doctor.name)}</option>
              ))}
            </select>
          </div>

          <div className={`field ${errors.date ? "has-error" : ""}`}>
            <label htmlFor="booking-date">{tr(ui.form.date)}</label>
            <input
              id="booking-date"
              name="date"
              type="date"
              min={minDate}
              value={form.date}
              onChange={(event) => update("date", event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "error-date" : undefined}
            />
            {errors.date && <p className="field__error" id="error-date"><AlertCircle size={14} aria-hidden="true" />{errors.date}</p>}
          </div>

          <div className="field field--full">
            <label htmlFor="booking-message">{tr(ui.form.message)}</label>
            <textarea
              id="booking-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={(event) => update("message", event.target.value)}
              placeholder={tr(ui.form.messagePlaceholder)}
            />
          </div>
        </div>

        <div className={`field field--consent ${errors.consent ? "has-error" : ""}`}>
          <label htmlFor="booking-consent" className="checkbox-label">
            <input
              id="booking-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={(event) => update("consent", event.target.checked)}
              aria-required="true"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "error-consent" : undefined}
            />
            <span>{tr(ui.form.consent)}</span>
          </label>
          {errors.consent && <p className="field__error" id="error-consent"><AlertCircle size={14} aria-hidden="true" />{errors.consent}</p>}
        </div>

        <p className="form-required-hint">{tr(ui.form.requiredHint)}</p>

        <button type="submit" className="btn btn--primary btn--block btn--lg">
          <WhatsAppIcon width={19} height={19} />
          {tr(ui.form.submit)}
        </button>

        <p className="form-privacy">{tr(ui.form.privacy)}</p>
      </form>
    </div>
  );
}
