import { webOptions } from "../i18n/webOptions";
import { estimates, firstTests } from "../i18n/projectGuide";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, CaretRight, Check, Plus } from "@phosphor-icons/react";
import type { ServiceId } from "../i18n/content";
import { useLanguage } from "../i18n/LanguageContext";
import { servicePageLabels, servicePages } from "../i18n/servicePages";
import { SERVICE_ICONS } from "../config/serviceIcons";
import { SERVICE_ORDER, SERVICE_PATHS } from "../config/routes";
import { Link } from "../router";
import { ServiceDemo } from "../demos/ServiceDemo";
import { ServiceFeature } from "./ServiceFeature";
import { Contact } from "../sections/Contact";
import { track } from "../utils/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, ease: EASE },
} as const;

function Section({ id, labelledBy, children, className = "" }: { id?: string; labelledBy: string; children: ReactNode; className?: string }) {
  return (
    <motion.section id={id} aria-labelledby={labelledBy} {...reveal} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-[1240px]">{children}</div>
    </motion.section>
  );
}

function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white">
      {children}
    </h2>
  );
}

export function ServicePage({ id }: { id: ServiceId }) {
  const { lang, t } = useLanguage();
  const page = servicePages[lang][id];
  const labels = servicePageLabels[lang];
  const options = id === "web" ? webOptions[lang] : null;
  const service = t.services.items.find((item) => item.id === id)!;
  const related = SERVICE_ORDER.filter((other) => other !== id).map((other) => t.services.items.find((item) => item.id === other)!);
  const Icon = SERVICE_ICONS[id];

  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden px-5 pt-28 pb-12 sm:px-8 sm:pt-32 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_50%_60%_at_30%_0%,rgb(255_255_255/0.09),transparent_75%)]"
        />
        <div className="relative mx-auto max-w-[1240px]">
          <nav aria-label={labels.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-white/60">
              <li>
                <Link href="/" className="rounded transition-colors hover:text-white">
                  {t.nav.home}
                </Link>
              </li>
              <li aria-hidden="true">
                <CaretRight size={12} />
              </li>
              <li>
                <Link href="/#servicios" className="rounded transition-colors hover:text-white">
                  {t.nav.services}
                </Link>
              </li>
              <li aria-hidden="true">
                <CaretRight size={12} />
              </li>
              <li aria-current="page" className="text-white/85">
                {service.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
              <p className="flex items-center gap-3 text-[15px] text-white/75">
                <span className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
                  <Icon size={19} weight="light" aria-hidden="true" />
                </span>
                {service.name}
              </p>
              <h1
                id="page-title"
                className="mt-6 max-w-[15ch] text-[clamp(2.3rem,5vw,4rem)] leading-[1.03] font-medium tracking-[-0.04em] text-balance text-white"
              >
                {page.h1}
              </h1>
              <p className="mt-6 max-w-[36rem] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-white/75">{page.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contacto"
                  onClick={() => track("contact_click", { location: `service_${id}` })}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  {t.hero.primaryCta}
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={options ? "#tipos-web" : "#alcance"}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-[15px] text-white transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  {options?.compare ?? labels.secondaryCta}
                </a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.8, ease: EASE }}>
              <ServiceDemo id={id} />
            </motion.div>
          </div>
        </div>
      </section>

      <Section labelledBy="needs-title" className="py-12 sm:py-14">
        <div className="grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <SectionTitle id="needs-title">{labels.needsTitle}</SectionTitle>
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {page.needs.map((need) => (
              <li key={need} className="flex items-start gap-3 text-[16px] leading-snug text-white/85">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-white/25 text-white">
                  <Check size={11} weight="bold" aria-hidden="true" />
                </span>
                {need}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {options && (
        <Section id="tipos-web" labelledBy="web-options-title" className="py-8 sm:py-12">
          <SectionTitle id="web-options-title">{options.title}</SectionTitle>
          <p className="mt-3 text-lg text-white/70">{options.example}</p>
          <ol className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {options.items.map((item, index) => (
              <li key={item.name} className="grid gap-3 py-6 md:grid-cols-[2fr_3fr] md:gap-8 md:py-7">
                <h3 className="flex items-baseline gap-4 text-[clamp(1.25rem,2vw,1.65rem)] leading-tight font-medium tracking-tight text-white">
                  <span className="text-sm font-semibold tracking-normal text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </h3>
                <div className="max-w-2xl">
                  <p className="text-lg leading-snug font-medium text-white">{item.purpose}</p>
                  <p className="mt-2 leading-relaxed text-white/70">{item.example}</p>
                  {index === options.items.length - 1 && (
                    <Link href={SERVICE_PATHS.software} className="mt-2 inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
                      {options.softwareLink}<ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <a href="#alcance" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 font-medium hover:bg-white/10">
            {labels.secondaryCta}
          </a>
        </Section>
      )}

      <Section id="alcance" labelledBy="scope-title" className="py-12 sm:py-14">
        <SectionTitle id="scope-title">{labels.scopeTitle}</SectionTitle>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-white/12 bg-ink-900 p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-lg font-medium text-white">
              <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
              {labels.initialTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {page.scope.initial.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/85">
                  <Check size={16} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-dashed border-white/18 p-6 sm:p-8">
            <h3 className="flex items-center gap-2.5 text-lg font-medium text-white/90">
              <span aria-hidden="true" className="size-2 rounded-full border border-white/50" />
              {labels.extensionsTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {page.scope.extensions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/70">
                  <Plus size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-white/50" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/65">{page.scope.note}</p>
        <div className="mt-9 grid gap-6 border-t border-white/15 pt-7 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-lg font-medium text-accent">{lang === "es" ? "Una prueba para tu primera entrega" : "A test for your first release"}</h3>
            <p className="mt-2 max-w-xl leading-relaxed text-white/80">{firstTests[lang][id]}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium">{lang === "es" ? "¿Qué determina el costo y el plazo?" : "What affects cost and timing?"}</h3>
            <p className="mt-2 max-w-xl leading-relaxed text-white/80">{estimates[lang][id]}</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="feature-title" className="py-12 sm:py-14">
        <div className="rounded-[28px] border border-white/10 bg-ink-900 p-6 sm:p-10 lg:p-12">
          <ServiceFeature feature={page.feature} tag={labels.illustrative} />
        </div>
      </Section>

      <Section labelledBy="examples-title" className="py-12 sm:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <SectionTitle id="examples-title">{labels.examplesTitle}</SectionTitle>
          <p className="max-w-md text-[14px] leading-relaxed text-white/60">{labels.examplesNote}</p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
          {page.examples.map((example) => (
            <li key={example.title} className="bg-ink-950 p-6 sm:p-8">
              <span className="text-[12px] font-medium text-white/55">{labels.illustrative}</span>
              <h3 className="mt-3 text-lg leading-snug font-medium text-white">{example.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/68">{example.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="process-title" className="py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-14">
          <div>
            <SectionTitle id="process-title">{labels.processTitle}</SectionTitle>
            <ol className="mt-8 border-t border-white/10">
              {page.process.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/10 py-5 sm:grid-cols-[3rem_12rem_1fr] sm:items-baseline">
                  <span className="text-[14px] text-white/50 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-[17px] font-medium text-white">{step.title}</h3>
                  <p className="col-start-2 mt-1 text-[15px] leading-snug text-white/68 sm:col-start-3 sm:mt-0">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-3xl border border-white/12 bg-ink-900 p-6 sm:p-8 lg:mt-[4.25rem]">
            <h2 id="deliverables-title" className="text-xl font-medium text-white">
              {labels.deliverablesTitle}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {page.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/85">
                  <Check size={16} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="faq-title" className="py-12 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <SectionTitle id="faq-title">{labels.faqTitle}</SectionTitle>
          <div className="border-t border-white/10">
            {page.faq.map((item) => (
              <details key={item.q} className="group border-b border-white/10">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[17px] font-medium text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-white/60 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-white/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="related-title" className="py-12 sm:py-14">
        <SectionTitle id="related-title">{labels.relatedTitle}</SectionTitle>
        <ul className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {related.map((item) => {
            const RelatedIcon = SERVICE_ICONS[item.id];
            return (
              <li key={item.id}>
                <Link
                  href={SERVICE_PATHS[item.id]}
                  onClick={() => track("service_viewed", { service: item.id, location: `related_${id}` })}
                  className="group flex h-full flex-col rounded-3xl border border-white/10 p-6 transition-colors hover:border-white/30 hover:bg-white/[0.03]"
                >
                  <span className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
                      <RelatedIcon size={19} weight="light" aria-hidden="true" />
                    </span>
                    <ArrowRight size={16} aria-hidden="true" className="text-white/45 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </span>
                  <span className="mt-5 text-[13px] text-white/60">{item.name}</span>
                  <span className="mt-1 text-lg leading-snug font-medium text-white">{item.headline}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Contact service={id} intro={page.contactIntro} />
    </>
  );
}
