import { useLanguage } from "../i18n/LanguageContext";
import { business } from "../config/business";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4 text-white">
          <Logo />
          <div>
            <p className="text-base font-medium">{business.name}</p>
            <p className="text-sm text-white/55">{t.footer.tagline}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm text-white/45 sm:items-end">
          <LanguageToggle />
          {business.isPlaceholderBrand && <p>{t.footer.placeholderNote}</p>}
          <p>
            © {year} {business.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
