import { useCallback, useContext } from "react";
import { LanguageContext } from "./context";
import type { Locale } from "./types";

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}

/** Returns a function that picks the current language from an L10n value. */
export function useTr() {
  const { lang } = useLanguage();
  return useCallback(
    (value: Record<Locale, unknown>) => value[lang],
    [lang],
  ) as <T,>(value: { ar: unknown; en: T }) => T;
}

/** Localizes a list whose items each hold both languages. */
export function useTrList() {
  const { lang } = useLanguage();
  return useCallback(
    (items: readonly Record<Locale, unknown>[]) => items.map((item) => item[lang]),
    [lang],
  ) as <T,>(items: readonly { ar: unknown; en: T }[]) => T[];
}
