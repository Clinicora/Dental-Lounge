import { createContext } from "react";
import type { Locale } from "./types";

export interface LanguageValue {
  lang: Locale;
  dir: "rtl" | "ltr";
  isRTL: boolean;
  setLang: (next: Locale) => void;
}

export const LanguageContext = createContext<LanguageValue | null>(null);
