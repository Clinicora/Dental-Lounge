import { Link } from "@tanstack/react-router";
import { Info, ShieldCheck } from "lucide-react";
import { generalProcess, services } from "../content/services";
import { seo } from "../content/seo";
import { servicesPage } from "../content/pages";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { usePageMeta } from "../i18n/usePageMeta";
import { CtaSection } from "../components/CtaSection";
import { DirArrow } from "../components/Arrow";
import { Journey } from "../components/Journey";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";

export function ServicesPage() {
  const tr = useTr();
  usePageMeta({ title: seo.services.title, description: seo.services.description, path: "/services" });

  return (
    <>
      <PageHero
        eyebrow={tr(servicesPage.eyebrow)}
        title={tr(servicesPage.title)}
        lead={tr(servicesPage.lead)}
        crumbs={[{ label: tr(ui.nav.services) }]}
        image="/images/dental-care.webp"
        imageAlt={tr({ ar: "طبيب أسنان أثناء العلاج — صورة توضيحية", en: "Dentist during treatment — representative image" })}
        badge={tr({ ar: "خدمات معروضة حاليًا", en: "Services currently listed" })}
      />

      <section className="section section--white">
        <div className="container">
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 80} className="service-card-wrap">
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <div className="info-panel services-page__note">
            <Info size={18} aria-hidden="true" />
            <div>
              <h2>{tr({ ar: "قائمة قابلة للتوسع", en: "A list designed to grow" })}</h2>
              <p>{tr(servicesPage.note)}</p>
            </div>
          </div>
          <p className="service-disclaimer">
            <ShieldCheck size={15} aria-hidden="true" />
            {tr(servicesPage.disclaimer)}
          </p>
        </div>
      </section>

      <section className="section section--lightblue process-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={tr(servicesPage.processEyebrow)}
              title={tr(servicesPage.processTitle)}
              lead={tr(servicesPage.processLead)}
              align="center"
            />
          </Reveal>
          <Reveal delay={80} className="journey-wrap">
            <Journey steps={tr(generalProcess)} />
          </Reveal>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link to="/book" className="btn btn--primary">
              {tr(ui.bookNow)}
              <DirArrow />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        title={tr(servicesPage.ctaTitle)}
        body={tr(servicesPage.ctaBody)}
        eyebrow={tr({ ar: "استشارة أولًا", en: "Start with a consultation" })}
        image="/images/dental-exam.webp"
        imageAlt={tr({ ar: "فحص أسنان — صورة توضيحية", en: "Dental examination — representative image" })}
      />
    </>
  );
}
