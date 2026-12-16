import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { content, type Content, type Language } from "./content";
import { track } from "../utils/analytics";

import { replaceLanguagePath, usePathname } from "../router";
import { directoryPath, isEnglish, localPath } from "../config/routes";

interface LanguageContextValue {
  lang: Language;
  t: Content;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const lang: Language = isEnglish(path) ? "en" : "es";
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    const next = lang === "es" ? "en" : "es";
    track("language_changed", { language: next });
    replaceLanguagePath((next === "en" ? "/en" : "") + directoryPath(localPath(path)));
  }, [lang, path]);

  const value = useMemo(() => ({ lang, t, toggleLanguage }), [lang, t, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
