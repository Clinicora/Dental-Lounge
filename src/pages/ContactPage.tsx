import { CalendarDays, Clock, Info, MapPin, Phone } from "lucide-react";
import { clinic, mapsDirectionsUrl, mapsEmbedUrl } from "../content/clinic";
import { contactPage } from "../content/pages";
import { seo } from "../content/seo";
import { site } from "../content/site.config";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { BookingForm } from "../components/BookingForm";
import { DirArrow } from "../components/Arrow";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "../components/icons";

export function ContactPage() {
  const tr = useTr();
  usePageMeta({ title: seo.contact.title, description: seo.contact.description, path: "/contact" });
  const whatsappHref = whatsappUrl(tr(clinic.whatsappMessage));
  const branches = clinic.locations.length
    ? clinic.locations
    : [{ name: site.location.area, address: clinic.address, phone: site.contact.phoneE164 }];

  return (
    <>
      <PageHero
        eyebrow={tr(contactPage.eyebrow)}
        title={tr(contactPage.title)}
        lead={tr(contactPage.lead)}
        crumbs={[{ label: tr(ui.nav.contact) }]}
      />

      <section className="section section--white">
        <div className="container">
          <div className="contact-cards">
            <Reveal>
              <div className="contact-card">
                <span className="contact-card__icon"><Phone size={20} aria-hidden="true" /></span>
                <div className="contact-card__content">
                  <h2>{tr(contactPage.cards.callTitle)}</h2>
                  <p>{tr(contactPage.cards.callBody)}</p>
                </div>
                <a href={CLINIC_PHONE_TEL} className="contact-card__link" dir="ltr">
                  <Phone size={14} aria-hidden="true" />
                  {clinic.phoneDisplay}
                </a>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="contact-card">
                <span className="contact-card__icon"><WhatsAppIcon width={20} height={20} /></span>
                <div className="contact-card__content">
                  <h2>{tr(contactPage.cards.whatsappTitle)}</h2>
                  <p>{tr(contactPage.cards.whatsappBody)}</p>
                </div>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="contact-card__link">
                  <WhatsAppIcon width={14} height={14} />
                  {tr(ui.whatsappShort)}
                </a>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="contact-card">
                <span className="contact-card__icon"><MapPin size={20} aria-hidden="true" /></span>
                <div className="contact-card__content">
                  <h2>{tr(contactPage.cards.visitTitle)}</h2>
                  <p>{tr(contactPage.cards.visitBody)}</p>
                </div>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="contact-card__link">
                  <MapPin size={14} aria-hidden="true" />
                  {tr(ui.directions)}
                </a>
              </div>
            </Reveal>
          </div>

          <section className="branches-section" aria-labelledby="branches-title">
            <div className="branches-section__head">
              <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />{tr({ ar: "زور عيادتنا", en: "Visit the clinic" })}</p>
              <h2 id="branches-title">{tr(contactPage.branchesTitle)}</h2>
            </div>
            <div className="branches-grid">
              {branches.map((branch) => {
                const lookup = encodeURIComponent(tr(branch.address));
                return (
                  <article className="branch-card" key={`${branch.name.en}-${branch.phone}`}>
                    <span className="branch-card__icon"><MapPin size={19} aria-hidden="true" /></span>
                    <h3>{tr(branch.name)}</h3>
                    <p>{tr(branch.address)}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${lookup}`} target="_blank" rel="noopener noreferrer"><MapPin size={14} aria-hidden="true" />{tr(ui.directions)}</a>
                    {branch.phone && (
                      <a href={`tel:${branch.phone}`} dir="ltr"><Phone size={14} aria-hidden="true" />{clinic.phoneDisplay}</a>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          <div className="contact-main">
            <Reveal className="contact-form-panel" id="book">
              <div className="contact-form-panel__head">
                <span className="contact-form-panel__icon"><CalendarDays size={20} aria-hidden="true" /></span>
                <div>
                  <h2>{tr(contactPage.formTitle)}</h2>
                  <p>{tr(contactPage.formLead)}</p>
                </div>
              </div>
              <BookingForm />
            </Reveal>

            <Reveal delay={100} className="contact-aside">
              <div className="contact-info-card">
                <h2>{tr(contactPage.formAsideTitle)}</h2>
                <p>{tr(contactPage.formAsideBody)}</p>
                <div className="contact-info-card__actions">
                  <a href={CLINIC_PHONE_TEL} className="btn btn--outline-light btn--block">
                    <Phone size={16} aria-hidden="true" />
                    <span dir="ltr">{clinic.phoneDisplay}</span>
                  </a>
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block">
                    <WhatsAppIcon width={17} height={17} />
                    {tr(ui.whatsappShort)}
                  </a>
                  <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light btn--block">
                    <MapPin size={16} aria-hidden="true" />
                    {tr(ui.directions)}
                  </a>
                </div>
                <p className="contact-info-card__hours">
                  <Clock size={12} aria-hidden="true" style={{ display: "inline", marginInlineEnd: 5 }} />
                  {tr(ui.hoursNote)}
                </p>
              </div>

              <div className="contact-social">
                <h2>{tr(contactPage.socialTitle)}</h2>
                <p>{tr(contactPage.socialLead)}</p>
                <div className="social-links-row">
                  {clinic.facebook && (
                    <a href={clinic.facebook} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.facebookLabel)}>
                      <FacebookIcon width={18} height={18} />
                    </a>
                  )}
                  {clinic.instagram && (
                    <a href={clinic.instagram} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.instagramLabel)}>
                      <InstagramIcon width={18} height={18} />
                    </a>
                  )}
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={tr(ui.whatsapp)}>
                    <WhatsAppIcon width={17} height={17} />
                  </a>
                </div>
              </div>

              <div className="contact-social">
                <h2>{tr(ui.addressLabel)}</h2>
                <p>{tr(clinic.address)}</p>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="contact-card__link">
                  <MapPin size={14} aria-hidden="true" />
                  {tr(ui.openInMaps)}
                  <DirArrow size={13} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className={`map-panel ${mapsEmbedUrl ? "" : "map-panel--empty"}`}>
            {mapsEmbedUrl ? (
              <iframe
                title={tr({ ar: `خريطة موقع ${site.identity.nameAr}`, en: `Map showing ${site.identity.name}'s location` })}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <div className="map-panel__fallback">
                <MapPin size={26} aria-hidden="true" />
                <strong>{tr(site.location.address)}</strong>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--navy">
                  {tr(ui.openInMaps)}
                  <DirArrow size={14} />
                </a>
              </div>
            )}
            <div className="map-panel__note">{tr({ ar: "موقع العيادة على الخريطة", en: "Clinic location on the map" })}</div>
            <div className="map-panel__info">
              <h2>{tr(contactPage.mapTitle)}</h2>
              <p>{tr(contactPage.mapLead)}</p>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                {tr(ui.openInMaps)}
                <DirArrow size={13} />
              </a>
            </div>
          </Reveal>

          <p className="faq-page__note" style={{ justifyContent: "center", marginTop: 26 }}>
            <Info size={13} aria-hidden="true" />
            {tr(ui.form.demoNotice)}
          </p>
        </div>
      </section>
    </>
  );
}
