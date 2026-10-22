import { useLanguage } from "../i18n/LanguageContext";
import { business } from "../config/business";
import { SERVICE_PATHS, contactHref, matchRoute } from "../config/routes";
import { Link, usePathname } from "../router";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";

const linkClass = "inline-flex min-h-9 items-center text-white/70 transition-colors hover:text-white";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const contact = contactHref(matchRoute(usePathname()));

  return (
    <footer className="border-t border-white/10 px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex items-start gap-4 text-white">
          <Logo />
          <div>
            <p className="text-base font-medium">{business.name}</p>
            <p className="mt-1 text-sm text-white/65">{t.footer.tagline}</p>
          </div>
        </div>

        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="text-sm font-medium text-white">
            {t.footer.servicesTitle}
          </h2>
          <ul className="mt-3 text-sm">
            {t.services.items.map((service) => (
              <li key={service.id}>
                <Link href={SERVICE_PATHS[service.id]} className={linkClass}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-site">
          <h2 id="footer-site" className="text-sm font-medium text-white">
            {t.footer.siteTitle}
          </h2>
          <ul className="mt-3 text-sm">
            <li>
              <Link href="/" className={linkClass}>
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link href="/#nosotros" className={linkClass}>
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link href={contact} className={linkClass}>
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {business.name}. {t.footer.rights}
          {business.isPlaceholderBrand && <span className="block sm:ml-2 sm:inline">{t.footer.placeholderNote}</span>}
        </p>
        <LanguageToggle />
      </div>
    </footer>
  );
}
