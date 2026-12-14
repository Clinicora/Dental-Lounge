import { Link } from "@tanstack/react-router";
import { Check, Ear, Heart, Info, MessageSquare } from "lucide-react";
import { about } from "../content/about";
import { doctors } from "../content/doctors";
import { seo } from "../content/seo";
import { ui } from "../content/ui";
import { useTr, useTrList } from "../i18n/useLanguage";
import { usePageMeta } from "../i18n/usePageMeta";
import { CtaSection } from "../components/CtaSection";
import { DirArrow } from "../components/Arrow";
import { DoctorPortrait } from "../components/DoctorPortrait";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const valueIcons = { ear: Ear, message: MessageSquare, heart: Heart };

export function AboutPage() {
  const tr = useTr();
  const trList = useTrList();
  usePageMeta({ title: seo.about.title, description: seo.about.description, path: "/about" });

  return (
    <>
      <PageHero
        eyebrow={tr(about.eyebrow)}
        title={tr(about.title)}
        lead={tr(about.lead)}
        crumbs={[{ label: tr(about.eyebrow) }]}
        image={about.image}
        imageAlt={tr(about.imageAlt)}
        badge={tr(about.imageBadge)}
      >
        <div className="hero__actions" style={{ marginTop: 26 }}>
          <Link to="/book" className="btn btn--primary">
            {tr(ui.bookNow)}
            <DirArrow />
          </Link>
          <Link to="/dentists" className="btn btn--outline">
            {tr(ui.meetDoctors)}
          </Link>
        </div>
      </PageHero>

      <section className="section section--white">
        <div className="container about-story">
          <Reveal>
            <SectionHeading eyebrow={tr(about.intro.eyebrow)} title={tr(about.intro.title)} />
            <div className="about-story__body">
              {tr(about.intro.body).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <ul className="about-story__points">
              {trList(about.intro.points).map((point) => (
                <li key={point}><span aria-hidden="true" />{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="about-story__media">
            <div className="about-story__frame">
              <img src={about.image} alt={tr(about.imageAlt)} width={1400} height={935} loading="lazy" decoding="async" />
              <span className="image-note">{tr(ui.representativeImage)}</span>
            </div>
            <div className="about-story__badge">
              <span aria-hidden="true" />
              {tr(about.imageBadge)}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--lightblue">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow={tr(about.values.eyebrow)} title={tr(about.values.title)} align="center" />
          </Reveal>
          <div className="values-grid">
            {about.values.items.map((item, index) => {
              const Icon = valueIcons[item.icon as keyof typeof valueIcons] ?? Heart;
              return (
                <Reveal key={item.title.en} delay={index * 90}>
                  <article className="value-card">
                    <span className="value-card__icon"><Icon size={21} aria-hidden="true" /></span>
                    <h3>{tr(item.title)}</h3>
                    <p>{tr(item.text)}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <p className="values-note">{tr(about.values.note)}</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container environment">
          <Reveal className="environment__media">
            {about.environment.images.map((image) => (
              <div className="environment__img" key={image.src}>
                <img src={image.src} alt={tr(image.alt)} width={1400} height={935} loading="lazy" decoding="async" />
              </div>
            ))}
          </Reveal>
          <Reveal delay={90}>
            <SectionHeading eyebrow={tr(about.environment.eyebrow)} title={tr(about.environment.title)} />
            <div className="environment__body">
              {tr(about.environment.body).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <p className="environment__note">
              <Info size={14} aria-hidden="true" />
              {tr(ui.representativeImage)} — {tr(ui.pendingApproval)}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <Reveal>
            <SectionHeading eyebrow={tr(about.team.eyebrow)} title={tr(about.team.title)} lead={tr(about.team.body)} align="center" />
          </Reveal>
          <div className="team-strip">
            {doctors.map((doctor, index) => (
              <Reveal key={doctor.id} delay={index * 80}>
                <Link to="/dentists" hash={doctor.id} className="team-mini">
                  <DoctorPortrait doctor={doctor} />
                  <div className="team-mini__body">
                    <div>
                      <h3>{tr(doctor.name)}</h3>
                      <span>{tr(ui.pendingApproval)}</span>
                    </div>
                    <Check size={17} aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="team-strip__action">
            <Link to="/dentists" className="btn btn--navy">
              {tr(ui.meetDoctors)}
              <DirArrow size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaSection title={tr(about.cta.title)} body={tr(about.cta.body)} eyebrow={tr(about.cta.eyebrow)} image="/images/clinic-chair.webp" imageAlt={tr(ui.representativeImage)} />
    </>
  );
}
