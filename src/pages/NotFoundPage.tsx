import { ArrowRight } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { SERVICE_PATHS } from "../config/routes";
import { Link } from "../router";

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="page-title" className="flex min-h-[80svh] items-center px-5 pt-28 pb-20 sm:px-8">
      <div className="mx-auto w-full max-w-[1240px]">
        <p className="text-[14px] text-white/55 tabular-nums">404</p>
        <h1 id="page-title" className="mt-4 max-w-[16ch] text-[clamp(2.3rem,5vw,4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-white">
          {t.notFound.title}
        </h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">{t.notFound.text}</p>
        <Link
          href="/"
          className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          {t.notFound.cta}
          <ArrowRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
        </Link>
        <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">
          {t.services.items.map((service) => (
            <li key={service.id}>
              <Link href={SERVICE_PATHS[service.id]} className="text-[15px] text-white/70 transition-colors hover:text-white">
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
