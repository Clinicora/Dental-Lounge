import { Link } from "@tanstack/react-router";
import { notFoundPage } from "../content/pages";
import { site } from "../content/site.config";
import { ui } from "../content/ui";
import { useTr } from "../i18n/useLanguage";
import { usePageMeta } from "../i18n/usePageMeta";
import { DirArrow } from "../components/Arrow";

export function NotFoundPage() {
  const tr = useTr();
  usePageMeta({
    title: { ar: `الصفحة غير موجودة | ${site.identity.nameAr}`, en: `Page not found | ${site.identity.name}` },
    description: { ar: "الصفحة المطلوبة غير موجودة. عد إلى الصفحة الرئيسية أو تواصل مع العيادة.", en: "The requested page does not exist. Return to the homepage or contact the clinic." },
    path: "/404",
    noindex: true,
  });

  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <p className="eyebrow" style={{ justifyContent: "center" }}>{tr(notFoundPage.eyebrow)}</p>
        <div className="notfound__code" aria-hidden="true">404</div>
        <h1>{tr(notFoundPage.title)}</h1>
        <p>{tr(notFoundPage.body)}</p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            {tr(ui.backHome)}
            <DirArrow size={16} />
          </Link>
          <Link to="/contact" className="btn btn--outline">
            {tr(ui.contactClinic)}
          </Link>
        </div>
      </div>
    </section>
  );
}
