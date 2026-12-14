import type { ReactNode } from "react";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  crumbs?: Crumb[];
  image?: string;
  imageAlt?: string;
  badge?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, lead, crumbs, image, imageAlt, badge, children }: PageHeroProps) {
  const tr = useTr();

  return (
    <section className="page-hero">
      <div className="page-hero__rings" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="container page-hero__inner">
        <div className="page-hero__content">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__lead">{lead}</p>
          {children}
        </div>
        {image && (
          <div className="page-hero__media">
            <div className="arch-frame arch-frame--hero">
              <img src={image} alt={imageAlt ?? ""} width={1400} height={935} loading="eager" decoding="async" />
            </div>
            {badge && (
              <div className="image-badge">
                <span className="image-badge__dot" aria-hidden="true" />
                {badge}
              </div>
            )}
            <span className="image-note">{tr(ui.representativeImage)}</span>
          </div>
        )}
      </div>
    </section>
  );
}
