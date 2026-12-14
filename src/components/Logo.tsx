import { Link } from "@tanstack/react-router";
import { useLanguage } from "../i18n/useLanguage";
import { site } from "../content/site.config";

export function Logo({ light = false, linked = true }: { light?: boolean; linked?: boolean }) {
  const { lang } = useLanguage();
  const initials =
    (lang === "ar" ? site.identity.shortNameAr || site.identity.nameAr : site.identity.shortName || site.identity.name)
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? "")
      .join("") || "•";

  const content = (
    <span className={`logo ${light ? "logo--light" : ""}`}>
      {site.identity.logoImage ? (
        <img className="logo__mark" src={site.identity.logoImage} alt="" />
      ) : (
        <span className="logo__mark logo__mark--initials" aria-hidden="true">{initials}</span>
      )}
      <span className="logo__text">
        <span className="logo__name">{lang === "ar" ? site.identity.shortNameAr : site.identity.shortName}</span>
        <span className="logo__sub">{site.identity.logoSub[lang]}</span>
      </span>
    </span>
  );

  if (!linked) return content;

  return (
    <Link
      to="/"
      className="logo-link"
      aria-label={lang === "ar" ? `${site.identity.nameAr} — الرئيسية` : `${site.identity.name} — Home`}
    >
      {content}
    </Link>
  );
}
