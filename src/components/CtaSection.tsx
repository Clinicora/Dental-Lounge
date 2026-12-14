import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { clinic } from "../content/clinic";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { DirArrow } from "./Arrow";
import { WhatsAppIcon } from "./icons";

interface CtaSectionProps {
  eyebrow?: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export function CtaSection({
  eyebrow,
  title,
  body,
  image = "/images/smile.webp",
  imageAlt = "",
}: CtaSectionProps) {
  const tr = useTr();

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-panel__rings" aria-hidden="true"><span /><span /></div>
          <div className="cta-panel__content">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" aria-hidden="true" />
              {eyebrow ?? tr({ ar: "الخطوة التالية", en: "Your next step" })}
            </p>
            <h2>{title}</h2>
            <p className="cta-panel__body">{body}</p>
            <div className="cta-panel__actions">
              <Link to="/book" className="btn btn--primary">
                {tr(ui.bookNow)}
                <DirArrow />
              </Link>
              <a
                href={whatsappUrl(tr(clinic.whatsappMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <WhatsAppIcon width={18} height={18} />
                {tr(ui.whatsapp)}
              </a>
              <a href={CLINIC_PHONE_TEL} className="cta-panel__phone">
                <Phone size={16} aria-hidden="true" />
                <span dir="ltr">{clinic.phoneDisplay}</span>
              </a>
            </div>
          </div>
          <div className="cta-panel__media">
            <div className="arch-frame arch-frame--cta">
              <img src={image} alt={imageAlt} width={1200} height={800} loading="lazy" decoding="async" />
            </div>
            <span className="cta-panel__media-note">{tr(ui.representativeImage)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
