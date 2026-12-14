import { Link } from "@tanstack/react-router";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const tr = useTr();
  return (
    <nav className="breadcrumbs" aria-label={tr({ ar: "مسار الصفحة", en: "Breadcrumb" })}>
      <ol>
        <li>
          <Link to="/">{tr(ui.breadcrumbHome)}</Link>
        </li>
        {items.map((item) => (
          <li key={item.label}>
            <span aria-hidden="true">/</span>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
