import { Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { clinic } from "../content/clinic";
import { site } from "../content/site.config";
import { ui } from "../content/ui";
import { useLanguage, useTr } from "../i18n/useLanguage";
import { whatsappUrl } from "../i18n/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const CURRENT_YEAR = new Date().getFullYear();

const footerLinks = [
  { to: "/", label: ui.nav.home },
  { to: "/about", label: ui.nav.about },
  { to: "/dentists", label: ui.nav.doctors },
  { to: "/services", label: ui.nav.services },
  { to: "/faq", label: ui.nav.faq },
  { to: "/contact", label: ui.nav.contact },
  { to: "/book", label: ui.book },
] as const;

export function Footer() {
  const tr = useTr();
  const { lang } = useLanguage();
  const branches = clinic.locations.length
    ? clinic.locations
    : [{ name: site.location.area, address: clinic.address, phone: site.contact.phoneE164 }];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo light />
            <p className="footer-brand__tagline">{tr(ui.footerTagline)}</p>
            <div className="footer-socials">
              {clinic.facebook && (
                <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.facebookLabel)} className="social-btn">
                  <FacebookIcon width={19} height={19} />
                </a>
              )}
              {clinic.instagram && (
                <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.instagramLabel)} className="social-btn">
                  <InstagramIcon width={19} height={19} />
                </a>
              )}
              <a
                href={whatsappUrl(tr(clinic.whatsappMessage))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={tr(ui.whatsapp)}
                className="social-btn"
              >
                <WhatsAppIcon width={18} height={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">{tr(ui.footerExplore)}</h2>
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{tr(link.label)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2 className="footer-col__title">{tr(ui.footerVisit)}</h2>
            <ul className="footer-info">
              {branches.map((branch) => (
                <li key={`${branch.name.en}-${branch.phone}`}>
                  <span className="footer-info__icon"><MapPin size={17} aria-hidden="true" /></span>
                  <div>
                    <span className="footer-info__label">{tr(branch.name)}</span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(tr(branch.address))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {tr(branch.address)}
                    </a>
                    {branch.phone && (
                      <a href={`tel:+2${branch.phone.replace(/\D/g, "")}`} dir="ltr">{site.contact.phoneDisplay}</a>
                    )}
                  </div>
                </li>
              ))}
              <li>
                <span className="footer-info__icon"><Clock size={17} aria-hidden="true" /></span>
                <div>
                  <span className="footer-info__label">{tr(ui.hoursLabel)}</span>
                  <span className="footer-info__muted">{tr(ui.hoursNote)}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-col--cta">
            <h2 className="footer-col__title">{tr(ui.footerContact)}</h2>
            <p className="footer-cta__text">
              {tr({
                ar: "فريق العيادة جاهز للإجابة على استفساراتك ومساعدتك في تجهيز موعد.",
                en: "The clinic team is ready to answer your questions and help you arrange an appointment.",
              })}
            </p>
            <Link to="/book" className="btn btn--primary btn--block">
              {tr(ui.book)}
            </Link>
            <a
              href={whatsappUrl(tr(clinic.whatsappMessage))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-light btn--block"
            >
              <WhatsAppIcon width={17} height={17} />
              {tr(ui.whatsappShort)}
            </a>
            <LanguageSwitcher compact />
          </div>
        </div>

        <div className="footer-note">
          <p>{tr(ui.footerNote)}</p>
          <p className="footer-note__concept">{tr(ui.concept)}</p>
        </div>

        <div className="footer-bottom">
          <p>© {CURRENT_YEAR} {lang === "ar" ? site.identity.nameAr : site.identity.name}. {tr(ui.copyright)}.</p>
          <p className="footer-bottom__credit">{tr(site.identity.credit)}</p>
        </div>
      </div>
    </footer>
  );
}
