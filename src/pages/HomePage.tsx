import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Award,
  Check,
  Feather,
  Heart,
  Info,
  MapPin,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { clinic } from "../content/clinic";
import { doctors } from "../content/doctors";
import { home } from "../content/home";
import { patientReviews, hasReviews } from "../content/reviews";
import { reviewsUrl } from "../content/clinic";
import { site } from "../content/site.config";
import { homeFaqs } from "../content/faqs";
import { services } from "../content/services";
import { ui } from "../content/ui";
import { seo } from "../content/seo";
import { useLanguage, useTr, useTrList } from "../i18n/useLanguage";
import { whatsappUrl } from "../i18n/types";
import { usePageMeta } from "../i18n/usePageMeta";
import { DirArrow } from "../components/Arrow";
import { CtaSection } from "../components/CtaSection";
import { DoctorCard } from "../components/DoctorCard";
import { FaqAccordion } from "../components/FaqAccordion";
import { Journey } from "../components/Journey";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";
import { WhatsAppIcon } from "../components/icons";

const whyIcons = {
  heart: Heart,
  message: MessageCircle,
  feather: Feather,
  award: Award,
  sparkle: Sparkles,
};

export function HomePage() {
  const [reviewPage, setReviewPage] = useState(0);
  const tr = useTr();
  const trList = useTrList();
  const { lang } = useLanguage();
  usePageMeta({ title: seo.home.title, description: seo.home.description, path: "/" });

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-dot"><Sparkles size={14} aria-hidden="true" /></span>
              {tr(home.hero.eyebrow)}
            </p>
            <h1 className="hero__title">
              <span className="hero__title-line">{tr(home.hero.titlePre)}</span>{" "}
              <span className={`hero__accent ${lang === "en" ? "hero__accent--serif" : "hero__accent--ar"}`}>
                {tr(home.hero.titleAccent)}
              </span>
            </h1>
            <p className="hero__lead">{tr(home.hero.lead)}</p>
            <div className="hero__actions">
              <Link to="/book" className="btn btn--primary btn--lg">
                {tr(ui.bookNow)}
                <DirArrow />
              </Link>
              <a href="#services" className="btn btn--ghost btn--lg">
                {tr(ui.exploreServices)}
              </a>
            </div>
          </div>

          <div className="hero__media">
            <div className="arch-frame arch-frame--hero">
              <img
                src={home.hero.image}
                sizes="(max-width: 980px) 92vw, 620px"
                width={1280}
                height={960}
                alt={tr(home.hero.imageAlt)}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero__care-card">
              <span className="hero__care-icon"><Heart size={18} fill="currentColor" aria-hidden="true" /></span>
              <span><strong>{tr(ui.heroCare)}</strong><small>{tr(ui.heroCareSub)}</small></span>
            </div>
            <span className="image-note">{tr(ui.representativeImage)}</span>
          </div>
        </div>
      </section>

      {hasReviews ? (
      <section className="reviews-section" aria-labelledby="reviews-title" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="container">
            <div className="reviews-section__heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />{tr(site.rating ? { ar: `مراجعات جوجل — ${site.rating.value} من ${site.rating.count}`, en: `Google reviews — ${site.rating.value} from ${site.rating.count}` } : { ar: "تجارب المرضى", en: "Patient reviews" })}</p>
              <h2 id="reviews-title">{tr({ ar: "ناس شاركونا تجربتهم.", en: "Patients sharing their experience." })}</h2>
            </div>
            <p>{tr({ ar: "مراجعات منقولة من جوجل كما هي. اضغط على أي مراجعة لقراءتها كاملة على جوجل.", en: "Reviews reproduced from Google as supplied. Click any review to read it in full on Google." })}</p>
          </div>
          <div className="reviews-grid" aria-live="polite">
            {patientReviews.slice(reviewPage * 3, reviewPage * 3 + 3).map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-card__top"><span className="review-card__quote" aria-hidden="true"><Quote size={18} /></span><a className="review-card__source" href={reviewsUrl} target="_blank" rel="noopener noreferrer">{tr({ ar: "مراجعة جوجل ↗", en: "Google review ↗" })}</a></div>
                <a className="review-card__text-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer" aria-label={tr({ ar: "اقرأ المراجعة كاملة على جوجل", en: "Read the full review on Google" })}><p className="review-card__text">“{tr(review.text)}”</p></a>
                <div className="review-card__by"><strong>{review.name}</strong><span>{tr(review.age)}</span></div>
              </article>
            ))}
          </div>
          <nav className="reviews-dots" aria-label={tr({ ar: "صفحات المراجعات", en: "Review pages" })}>
            {Array.from({ length: Math.ceil(patientReviews.length / 3) }, (_, page) => (
              <button
                key={page}
                type="button"
                className={`reviews-dot ${reviewPage === page ? "is-active" : ""}`}
                aria-label={tr({ ar: `عرض المراجعات من ${page * 3 + 1} إلى ${Math.min((page + 1) * 3, patientReviews.length)}`, en: `Show reviews ${page * 3 + 1} to ${Math.min((page + 1) * 3, patientReviews.length)}` })}
                aria-current={reviewPage === page ? "true" : undefined}
                onClick={() => setReviewPage(page)}
              />
            ))}
          </nav>
        </div>
      </section>
      ) : (
      <section className="reviews-section" aria-labelledby="reviews-title">
        <div className="container">
          <div className="reviews-section__heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__line" aria-hidden="true" />{tr(home.feedback.eyebrow)}</p>
              <h2 id="reviews-title">{tr(home.feedback.title)}</h2>
            </div>
            <p>{tr(home.feedback.body)}</p>
          </div>
        </div>
      </section>
      )}

      {home.facts.length > 1 && (
        <section className="facts" aria-label={tr({ ar: "معلومات سريعة عن العيادة", en: "Clinic facts" })}>
          <div className="container">
            <div className="facts__panel">
              {home.facts.map((fact) => (
                <div className="facts__item" key={fact.label.en}>
                  <span className="facts__value">{tr(fact.value)}</span>
                  <span className="facts__label">{tr(fact.label)}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section intro" id="about-preview">
        <div className="container intro__grid">
          <Reveal className="intro__content">
            <SectionHeading eyebrow={tr(home.intro.eyebrow)} title={tr(home.intro.title)} />
            <div className="intro__body">
              {tr(home.intro.body).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ul className="intro__points">
              {trList(home.intro.points).map((point) => (
                <li key={point}><span><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{point}</li>
              ))}
            </ul>
            <div className="intro__actions">
              <Link to="/about" className="btn btn--navy">
                {tr({ ar: "تعرّف على العيادة", en: "More about the clinic" })}
                <DirArrow />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="intro__media">
            <div className="intro__img-main">
              <img src={home.intro.image} alt={tr(home.intro.imageAlt)} width={1400} height={935} loading="lazy" decoding="async" />
              <span className="image-note">{tr(ui.representativeImage)}</span>
            </div>
            <div className="intro__img-small">
              <img src={home.intro.imageSmall} alt={tr(home.intro.imageSmallAlt)} width={1400} height={936} loading="lazy" decoding="async" />
            </div>
            <div className="intro__stat">
              <span className="intro__stat-value">{tr(home.intro.cardValue)}</span>
              <span className="intro__stat-label">{tr(home.intro.cardLabel)}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft services" id="services">
        <div className="container">
          <Reveal className="services__head">
            <SectionHeading eyebrow={tr(home.services.eyebrow)} title={tr(home.services.title)} lead={tr(home.services.lead)} />
            <Link to="/services" className="text-link">
              {tr(ui.allServices)}
              <DirArrow size={16} />
            </Link>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 80} className="service-card-wrap">
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <p className="services__note">
            <Info size={15} aria-hidden="true" />
            {tr(home.services.note)}
          </p>
        </div>
      </section>

      <section className="section section--lightblue why" id="why-clinic">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow={tr(home.why.eyebrow)} title={tr(home.why.title)} lead={tr(home.why.lead)} />
          </Reveal>
          <div className="why__grid">
            <Reveal className="why__media">
              <div className="why__frame">
                <img src={home.why.image} alt={tr(home.why.imageAlt)} width={1400} height={933} loading="lazy" decoding="async" />
              </div>
              <div className="why__badge">
                <MapPin size={19} aria-hidden="true" />
                <div>
                  <strong>{tr(site.location.area)}</strong>
                  <span>{tr(ui.whyArea)}</span>
                </div>
              </div>
              <span className="image-note">{tr(ui.representativeImage)}</span>
            </Reveal>
            <Reveal delay={100} className="why__content">
              <div className="why__list">
                {home.why.items.map((item) => {
                  const Icon = whyIcons[item.icon as keyof typeof whyIcons] ?? Sparkles;
                  return (
                    <div className="why__item" key={item.title.en}>
                      <span className="why__icon"><Icon size={19} aria-hidden="true" /></span>
                      <div>
                        <h3>{tr(item.title)}</h3>
                        <p>{tr(item.text)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="why__note">
                <ShieldCheck size={13} aria-hidden="true" />
                {tr(home.why.note)}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section doctors-section" id="doctors">
        <div className="container">
          <Reveal className="doctors__head">
            <SectionHeading eyebrow={tr(home.doctors.eyebrow)} title={tr(home.doctors.title)} lead={tr(home.doctors.lead)} light />
            <Link to="/dentists" className="btn btn--outline-light">
              {tr(ui.meetDoctors)}
              <DirArrow size={16} />
            </Link>
          </Reveal>
          <div className="doctors-grid">
            {doctors.map((doctor, index) => (
              <Reveal key={doctor.id} delay={index * 90}>
                <DoctorCard doctor={doctor} />
              </Reveal>
            ))}
          </div>
          <p className="doctors__note">
            <Info size={14} aria-hidden="true" />
            {tr(home.doctors.note)}
          </p>
        </div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={tr(home.journey.eyebrow)}
              title={tr(home.journey.title)}
              lead={tr(home.journey.lead)}
              align="center"
            />
          </Reveal>
          <Reveal delay={100} className="journey-wrap">
            <Journey steps={home.journey.steps.map((step) => ({ title: tr(step.title), text: tr(step.text) }))} />
            <p className="journey__note">{tr(home.journey.note)}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft gallery" id="gallery">
        <div className="container">
          <Reveal className="gallery-head">
            <SectionHeading eyebrow={tr(home.gallery.eyebrow)} title={tr(home.gallery.title)} lead={tr(home.gallery.lead)} />
            <span className="gallery-count" aria-hidden="true">{String(home.gallery.items.length).padStart(2, "0")}<span>SPACES</span></span>
          </Reveal>
          <div className="gallery-grid">
            {home.gallery.items.map((item, index) => (
              <Reveal key={item.caption.en} delay={(index % 3) * 70} className="gallery-item">
                <img src={item.src} alt={tr(item.alt)} width={1400} height={933} loading="lazy" decoding="async" />
                <span className="gallery-item__badge">{tr(ui.representativeImage)}</span>
                <span className="gallery-item__caption">{tr(item.caption)}</span>
              </Reveal>
            ))}
          </div>
          <p className="gallery-note">
            <Info size={14} aria-hidden="true" />
            {tr(home.gallery.note)}
          </p>
        </div>
      </section>

      <section className="section faq-preview" id="faq-preview">
        <div className="container faq-preview__grid">
          <Reveal className="faq-preview__aside">
            <SectionHeading eyebrow={tr(home.faq.eyebrow)} title={tr(home.faq.title)} lead={tr(home.faq.lead)} />
            <div className="faq-preview__actions">
              <Link to="/faq" className="btn btn--navy">
                {tr(ui.viewAllFaq)}
                <DirArrow size={16} />
              </Link>
              <a
                href={whatsappUrl(tr(clinic.whatsappMessage))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <WhatsAppIcon width={17} height={17} />
                {tr(ui.whatsappShort)}
              </a>
            </div>
            <p className="faq-preview__small">
              <Info size={14} aria-hidden="true" />
              {tr({ ar: "لا توجد أسعار أو سياسات غير مؤكدة على الموقع. للتفاصيل التي تخص حالتك، تواصل مع العيادة.", en: "No unconfirmed prices or policies are shown on this site. For details about your situation, contact the clinic." })}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <FaqAccordion items={homeFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaSection
        eyebrow={tr(home.cta.eyebrow)}
        title={tr(home.cta.title)}
        body={tr(home.cta.body)}
        image={home.cta.image}
        imageAlt={tr(home.cta.imageAlt)}
      />
    </>
  );
}
