import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MapPin, Menu, Phone, X } from "lucide-react";
import { clinic } from "../content/clinic";
import { site } from "../content/site.config";
import { ui } from "../content/ui";
import { useLanguage, useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { FacebookIcon, WhatsAppIcon } from "./icons";

const navLinks = [
  { to: "/", label: ui.nav.home },
  { to: "/about", label: ui.nav.about },
  { to: "/dentists", label: ui.nav.doctors },
  { to: "/services", label: ui.nav.services },
  { to: "/faq", label: ui.nav.faq },
  { to: "/contact", label: ui.nav.contact },
] as const;

export function Header() {
  const { isRTL } = useLanguage();
  const tr = useTr();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const BookArrow = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <span className="topbar__item">
              <MapPin size={14} aria-hidden="true" />
              {tr({ ar: `${site.identity.focus.ar} — ${site.location.area.ar}`, en: `${site.identity.focus.en} — ${site.location.area.en}` })}
            </span>
            <span className="topbar__dot" aria-hidden="true" />
            <span className="topbar__item">{tr(site.identity.category)}</span>
          </div>
          <div className="topbar__right">
            <a className="topbar__phone" href={CLINIC_PHONE_TEL}>
              <Phone size={14} aria-hidden="true" />
              <span dir="ltr">{clinic.phoneDisplay}</span>
            </a>
            {clinic.facebook && (
              <>
                <span className="topbar__dot" aria-hidden="true" />
                <a className="topbar__icon" href={clinic.facebook} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.facebookLabel)}>
                  <FacebookIcon width={15} height={15} />
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container site-header__inner">
          <Logo />

          <nav className="desktop-nav" aria-label={tr({ ar: "التنقل الرئيسي", en: "Main navigation" })}>
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`desktop-nav__link ${isActive(link.to) ? "is-active" : ""}`}
                aria-current={isActive(link.to) ? "page" : undefined}
              >
                {tr(link.label)}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <LanguageSwitcher />
            <Link to="/book" className="btn btn--primary btn--sm header-book">
              <span>{tr(ui.book)}</span>
              <BookArrow size={16} aria-hidden="true" />
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className="menu-btn"
              aria-label={tr(ui.menu)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={tr({ ar: "قائمة الموقع", en: "Site menu" })}
        aria-hidden={!open}
      >
        <div className="mobile-menu__top container">
          <Logo light />
          <button
            ref={closeRef}
            type="button"
            className="mobile-menu__close"
            aria-label={tr(ui.close)}
            onClick={() => {
              setOpen(false);
              menuBtnRef.current?.focus();
            }}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-menu__body container">
          <nav className="mobile-nav" aria-label={tr({ ar: "التنقل الرئيسي", en: "Main navigation" })}>
            {navLinks.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-nav__link ${isActive(link.to) ? "is-active" : ""}`}
                tabIndex={open ? 0 : -1}
                onClick={closeMenu}
              >
                <span className="mobile-nav__index">0{index + 1}</span>
                <span>{tr(link.label)}</span>
                <BookArrow size={20} aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mobile-menu__actions">
            <Link to="/book" className="btn btn--primary btn--block" tabIndex={open ? 0 : -1} onClick={closeMenu}>
              {tr(ui.book)}
              <BookArrow size={17} aria-hidden="true" />
            </Link>
            <a href={CLINIC_PHONE_TEL} className="btn btn--outline-light btn--block" tabIndex={open ? 0 : -1} onClick={closeMenu}>
              <Phone size={17} aria-hidden="true" />
              <span dir="ltr">{clinic.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl(tr(clinic.whatsappMessage))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp btn--block"
              tabIndex={open ? 0 : -1}
              onClick={closeMenu}
            >
              <WhatsAppIcon width={18} height={18} />
              {tr(ui.whatsapp)}
            </a>
          </div>

          <div className="mobile-menu__meta">
            <p>
              <MapPin size={15} aria-hidden="true" />
              {tr(clinic.address)}
            </p>
            <LanguageSwitcher compact />
          </div>
        </div>
      </div>
    </>
  );
}
