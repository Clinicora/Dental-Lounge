import { Link, useParams } from "@tanstack/react-router";
import { Check, Info, Phone, ShieldCheck } from "lucide-react";
import { clinic } from "../content/clinic";
import { servicesPage } from "../content/pages";
import { generalProcess, getService, serviceDisclaimer, services } from "../content/services";
import { serviceSeo, seo } from "../content/seo";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { CLINIC_PHONE_TEL, whatsappUrl } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { CtaSection } from "../components/CtaSection";
import { DirArrow } from "../components/Arrow";
import { FaqAccordion } from "../components/FaqAccordion";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { ServiceGlyph } from "../components/ServiceGlyph";
import { WhatsAppIcon } from "../components/icons";

const sectionLinks = [
  { id: "overview", label: servicesPage.detail.overview },
  { id: "involves", label: servicesPage.detail.involves },
  { id: "candidates", label: servicesPage.detail.candidates },
  { id: "process", label: servicesPage.detail.process },
  { id: "faqs", label: servicesPage.detail.faqs },
];

export function ServiceDetailPage() {
  const tr = useTr();
  const { slug } = useParams({ from: "/services/$slug" });
  const service = getService(slug);
  const meta = service ? serviceSeo(service) : seo.services;
  usePageMeta({ title: meta.title, description: meta.description, path: `/services/${slug}` });

  if (!service) {
    return (
      <section className="notfound">
        <div className="container notfound__inner">
          <p className="eyebrow">{tr({ ar: "خدمة غير موجودة", en: "Service not found" })}</p>
          <h1>{tr({ ar: "لم نعثر على هذه الخدمة.", en: "We couldn't find that service." })}</h1>
          <p>{tr({ ar: "قد يكون الرابط قديمًا. يمكنك استعراض كل الخدمات المتاحة حاليًا.", en: "The link may be out of date. You can browse all currently listed services." })}</p>
          <div className="notfound__actions">
            <Link to="/services" className="btn btn--primary">{tr(servicesPage.detail.backToServices)}</Link>
            <Link to="/contact" className="btn btn--outline">{tr(ui.contactClinic)}</Link>
          </div>
        </div>
      </section>
    );
  }

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 4);
  const title = tr(service.title);
  const localizedProcess = tr(generalProcess);

  return (
    <>
      <PageHero
        eyebrow={tr({ ar: "خدماتنا", en: "Our services" })}
        title={title}
        lead={tr(service.short)}
        crumbs={[{ label: tr(ui.nav.services), to: "/services" }, { label: title }]}
        image={service.image}
        imageAlt={tr(service.imageAlt)}
        badge={tr({ ar: "معلومات تعليمية عامة", en: "General education" })}
      />

      <section className="section section--white">
        <div className="container service-detail">
          <article className="service-detail__article">
            <Reveal id="overview" className="content-block">
              <h2><span className="section-num">01</span>{tr(servicesPage.detail.overview)}</h2>
              {tr(service.intro).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p className="service-disclaimer">
                <ShieldCheck size={15} aria-hidden="true" />
                {tr(serviceDisclaimer)}
              </p>
            </Reveal>

            <Reveal className="content-block" id="involves">
              <h2><span className="section-num">02</span>{tr(servicesPage.detail.involves)}</h2>
              <ul className="check-list">
                {tr(service.involves).map((item) => (
                  <li key={item}><span><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{item}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="content-block" id="candidates">
              <h2><span className="section-num">03</span>{tr(servicesPage.detail.candidates)}</h2>
              <ul className="dot-list">
                {tr(service.candidates).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>

            <Reveal className="content-block" id="process">
              <h2><span className="section-num">04</span>{tr(servicesPage.detail.process)}</h2>
              <ol className="service-process">
                {localizedProcess.map((step, index) => (
                  <li key={step.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {tr(service.note) && (
              <p className="service-disclaimer" style={{ marginTop: 26 }}>
                <Info size={15} aria-hidden="true" />
                {tr(service.note)}
              </p>
            )}

            <Reveal className="content-block" id="faqs">
              <h2><span className="section-num">05</span>{tr(servicesPage.detail.faqs)}</h2>
              <FaqAccordion items={tr(service.faqs).map((faq, index) => ({
                id: `service-faq-${index}`,
                q: { ar: faq.q, en: faq.q },
                a: { ar: faq.a, en: faq.a },
              }))} />
            </Reveal>

            <Reveal className="content-block">
              <h2>{tr(servicesPage.detail.related)}</h2>
              <div className="related-grid">
                {related.map((item) => (
                  <Link key={item.slug} to="/services/$slug" params={{ slug: item.slug }} className="related-link">
                    {tr(item.title)}
                    <DirArrow size={15} />
                  </Link>
                ))}
              </div>
            </Reveal>
          </article>

          <aside className="service-sidebar" aria-label={tr({ ar: "معلومات الخدمة", en: "Service information" })}>
            <div className="sidebar-card">
              <span className="sidebar-card__icon"><ServiceGlyph icon={service.icon} /></span>
              <h2>{title}</h2>
              <ul>
                {sectionLinks.map((link) => (
                  <li key={link.id}><a href={`#${link.id}`}>{tr(link.label)}</a></li>
                ))}
              </ul>
              <ul className="glance-list">
                <li><Check size={12} aria-hidden="true" />{tr({ ar: "تبدأ باستشارة وفحص", en: "Starts with a consultation" })}</li>
                <li><Check size={12} aria-hidden="true" />{tr({ ar: "الخطة تُحدد بعد التقييم", en: "Plan decided after assessment" })}</li>
                <li><Check size={12} aria-hidden="true" />{tr({ ar: "لا وعود بنتائج مضمونة", en: "No guaranteed outcomes" })}</li>
              </ul>
              <div className="sidebar-card__actions">
                <Link to="/book" className="btn btn--primary btn--sm btn--block">
                  {tr(ui.bookNow)}
                  <DirArrow size={15} />
                </Link>
                <a
                  href={whatsappUrl(tr(clinic.whatsappMessage))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm btn--block"
                >
                  <WhatsAppIcon width={15} height={15} />
                  {tr(ui.whatsappShort)}
                </a>
              </div>
            </div>

            <div className="sidebar-card sidebar-card--navy">
              <h2>{tr({ ar: "تفضل الاتصال؟", en: "Prefer to call?" })}</h2>
              <p>{tr({ ar: "فريق العيادة يساعدك في الاستفسار عن الخدمة وتحديد موعد مناسب.", en: "The clinic team can help with questions about this service and finding a suitable appointment." })}</p>
              <div className="sidebar-card__actions">
                <a href={CLINIC_PHONE_TEL} className="btn btn--outline-light btn--sm btn--block">
                  <Phone size={15} aria-hidden="true" />
                  <span dir="ltr">{clinic.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <p className="sidebar-note">{tr({ ar: "الصور المعروضة توضيحية وليست صورًا للعيادة.", en: "Images shown are representative and not photographs of the clinic." })}</p>
          </aside>
        </div>
      </section>

      <CtaSection
        title={tr(servicesPage.detail.ctaTitle)}
        body={tr(servicesPage.detail.ctaBody)}
        eyebrow={tr({ ar: "الخطوة التالية", en: "Next step" })}
        image="/images/exam.webp"
        imageAlt={tr({ ar: "فحص أسنان في العيادة — صورة توضيحية", en: "Dental examination at a clinic — representative image" })}
      />
    </>
  );
}
