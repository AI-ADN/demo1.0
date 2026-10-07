import { useLanguage } from "../i18n/LanguageContext";

export function LanguageToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { lang, t, toggleLanguage } = useLanguage();
  const base = tone === "dark" ? "text-white/55" : "text-muted";
  const active = tone === "dark" ? "text-white" : "text-ink-950";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.languageToggle.switchTo}
      className={`inline-flex min-h-11 items-center gap-1.5 px-2 text-[13px] font-medium uppercase tracking-wider transition-colors ${base}`}
    >
      <span className={lang === "es" ? active : undefined}>ES</span>
      <span aria-hidden="true">/</span>
      <span className={lang === "en" ? active : undefined}>EN</span>
    </button>
  );
}
