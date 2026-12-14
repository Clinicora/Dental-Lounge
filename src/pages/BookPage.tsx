import { Link } from "@tanstack/react-router";
import { Info, MapPin, Phone } from "lucide-react";
import { clinic, mapsDirectionsUrl } from "../content/clinic";
import { bookPage } from "../content/pages";
import { seo } from "../content/seo";
import { ui } from "../content/ui";
import { useTr, useTrList } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { BookingForm } from "../components/BookingForm";
import { DirArrow } from "../components/Arrow";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";

export function BookPage() {
  const tr = useTr();
  const trList = useTrList();
  usePageMeta({ title: seo.book.title, description: seo.book.description, path: "/book" });

  return (
    <>
      <PageHero
        eyebrow={tr(bookPage.eyebrow)}
        title={tr(bookPage.title)}
        lead={tr(bookPage.lead)}
        crumbs={[{ label: tr(ui.book) }]}
      >
        <div className="info-panel" style={{ marginTop: 24, maxWidth: 640 }}>
          <Info size={18} aria-hidden="true" />
          <div>
            <h2>{tr(bookPage.noteTitle)}</h2>
            <p>{tr(bookPage.note)}</p>
          </div>
        </div>
      </PageHero>

      <section className="section section--white">
        <div className="container book-layout">
          <Reveal className="book-form-card">
            <BookingForm />
          </Reveal>

          <Reveal delay={100} className="book-aside">
            <div className="book-steps">
              <h2>{tr({ ar: "ما يحدث بعد الإرسال", en: "What happens next" })}</h2>
              <ol>
                {trList(bookPage.steps).map((step, index) => (
                  <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>
                ))}
              </ol>
            </div>

            <div className="book-aside__media">
              <img src={bookPage.image} alt={tr(bookPage.imageAlt)} width={1200} height={800} loading="lazy" decoding="async" />
              <span>{tr(ui.representativeImage)}</span>
            </div>

            <div className="book-direct">
              <h2>{tr(bookPage.directTitle)}</h2>
              <p>{tr(bookPage.directBody)}</p>
              <a href={CLINIC_PHONE_TEL} className="book-direct__phone" dir="ltr">
                <Phone size={18} aria-hidden="true" />
                {clinic.phoneDisplay}
              </a>
              <p className="book-direct__hours">{tr(ui.hoursNote)}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
                <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline btn--sm">
                  <MapPin size={14} aria-hidden="true" />
                  {tr(ui.directions)}
                </a>
                <Link to="/contact" className="btn btn--ghost btn--sm">
                  {tr(ui.contactClinic)}
                  <DirArrow size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
