import { useLanguage, useTr } from "../i18n/useLanguage";
import { ui } from "../content/ui";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();
  const tr = useTr();

  return (
    <div className={`lang-switch ${compact ? "lang-switch--compact" : ""}`} role="group" aria-label={tr(ui.language)}>
      <button
        type="button"
        className={lang === "ar" ? "is-active" : undefined}
        onClick={() => setLang("ar")}
        aria-pressed={lang === "ar"}
        lang="ar"
      >
        العربية
      </button>
      <span className="lang-switch__divider" aria-hidden="true" />
      <button
        type="button"
        className={lang === "en" ? "is-active" : undefined}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        lang="en"
      >
        EN
      </button>
    </div>
  );
}
