import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext, type LanguageValue } from "./context";
import type { Locale } from "./types";
import { site } from "../content/site.config";

const LANG_STORAGE_KEY = `${site.slug}-lang`;

function readInitialLang(): Locale {
  if (typeof window === "undefined") return "ar";
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
    const query = new URLSearchParams(window.location.search).get("lang");
    if (query === "ar" || query === "en") return query;
  } catch {
    // Storage can be unavailable in private modes; Arabic remains the default.
  }
  return "ar";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(readInitialLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Language still works for this session if storage is blocked.
    }
  }, [lang, dir]);

  const setLang = useCallback((next: Locale) => setLangState(next), []);

  const value = useMemo<LanguageValue>(
    () => ({ lang, dir, isRTL: lang === "ar", setLang }),
    [lang, dir, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
