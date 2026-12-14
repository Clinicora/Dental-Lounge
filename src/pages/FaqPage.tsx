import { Link } from "@tanstack/react-router";
import { CalendarDays, Heart, Info, MapPin, Phone } from "lucide-react";
import { faqCategories, faqPage } from "../content/faqs";
import { seo } from "../content/seo";
import { site } from "../content/site.config";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { whatsappUrl } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { DirArrow } from "../components/Arrow";
import { FaqAccordion } from "../components/FaqAccordion";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { ToothIcon, WhatsAppIcon } from "../components/icons";

function CategoryIcon({ name, size = 18 }: { name: "calendar" | "tooth" | "heart" | "pin"; size?: number }) {
  switch (name) {
    case "calendar":
      return <CalendarDays size={size} aria-hidden="true" />;
    case "tooth":
      return <ToothIcon width={size} height={size} aria-hidden="true" />;
    case "heart":
      return <Heart size={size} aria-hidden="true" />;
    case "pin":
      return <MapPin size={size} aria-hidden="true" />;
  }
}

export function FaqPage() {
  const tr = useTr();
  usePageMeta({ title: seo.faq.title, description: seo.faq.description, path: "/faq" });

  return (
    <>
      <PageHero
        eyebrow={tr(faqPage.eyebrow)}
        title={tr(faqPage.title)}
        lead={tr(faqPage.lead)}
        crumbs={[{ label: tr(ui.nav.faq) }]}
      >
        <p className="faq-page__note">
          <Info size={14} aria-hidden="true" />
          {tr(faqPage.note)}
        </p>
      </PageHero>

      <nav className="faq-page__nav" aria-label={tr({ ar: "أقسام الأسئلة", en: "FAQ categories" })}>
        <div className="container">
          <div className="faq-chips">
            {faqCategories.map((category) => {
              return (
                <a key={category.id} href={`#${category.id}`} className="faq-chip">
                  <CategoryIcon name={category.icon} size={14} />
                  {tr(category.title)}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      <section className="section section--white">
        <div className="container" style={{ maxWidth: 900 }}>
          {faqCategories.map((category, index) => {
            return (
              <Reveal key={category.id} className="faq-category" id={category.id}>
                <div className="faq-category__head">
                  <span className="faq-category__icon"><CategoryIcon name={category.icon} size={22} /></span>
                  <div>
                    <h2>{tr(category.title)}</h2>
                    <p>{tr(category.lead)}</p>
                  </div>
                </div>
                <FaqAccordion items={category.items} defaultOpen={index === 0 ? category.items[0]?.id : undefined} />
              </Reveal>
            );
          })}

          <div className="faq-still">
            <div>
              <h2>{tr(faqPage.stillTitle)}</h2>
              <p>{tr(faqPage.stillBody)}</p>
            </div>
            <div className="faq-still__actions">
              <Link to="/contact" className="btn btn--primary">
                {tr(ui.contactClinic)}
                <DirArrow size={16} />
              </Link>
              <a
                href={whatsappUrl(tr({ ar: `مرحباً ${site.identity.nameAr}، لدي سؤال.`, en: `Hello ${site.identity.name}, I have a question.` }))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <WhatsAppIcon width={17} height={17} />
                {tr(ui.whatsappShort)}
              </a>
            </div>
          </div>
          <p className="faq-page__note" style={{ justifyContent: "center" }}>
            <Phone size={12} aria-hidden="true" />
            {tr({ ar: `يمكنك أيضًا الاتصال على ${site.contact.phoneDisplay} للاستفسار عن المواعيد.`, en: `You can also call ${site.contact.phoneDisplay} to ask about appointments.` })}
          </p>
        </div>
      </section>
    </>
  );
}
