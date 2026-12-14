import { Link } from "@tanstack/react-router";
import type { Service } from "../content/services";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { DirArrow } from "./Arrow";
import { ServiceGlyph } from "./ServiceGlyph";

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  const tr = useTr();
  return (
    <article className="service-card">
      <Link to="/services/$slug" params={{ slug: service.slug }} className="service-card__image-link" tabIndex={-1} aria-hidden="true">
        <img
          src={service.image}
          alt={tr(service.imageAlt)}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: service.imagePosition ?? "center" }}
        />
        <span className="service-card__icon"><ServiceGlyph icon={service.icon} /></span>
      </Link>
      <div className="service-card__body">
        {typeof index === "number" && <span className="service-card__index">0{index + 1}</span>}
        <h3>
          <Link to="/services/$slug" params={{ slug: service.slug }}>{tr(service.title)}</Link>
        </h3>
        <p>{tr(service.short)}</p>
        <Link to="/services/$slug" params={{ slug: service.slug }} className="text-link">
          {tr(ui.learnMore)}
          <DirArrow size={16} />
        </Link>
      </div>
    </article>
  );
}
