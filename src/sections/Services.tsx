import { useRef, type ComponentType } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import type { ServiceContent, ServiceId } from "../i18n/content";
import { BlurText } from "../components/BlurText";
import { DemoScreen } from "../demos/DemoScreen";
import { WebDemo } from "../demos/WebDemo";
import { IntegrationsDemo } from "../demos/IntegrationsDemo";
import { EcommerceDemo } from "../demos/EcommerceDemo";
import { ChatbotDemo } from "../demos/ChatbotDemo";
import { SERVICE_ICONS, serviceAnchor } from "../config/serviceIcons";
import { track } from "../utils/analytics";
import { useMediaQuery } from "../hooks/useMediaQuery";

const DEMOS: Record<ServiceId, ComponentType<{ playing: boolean }>> = {
  web: WebDemo,
  integrations: IntegrationsDemo,
  ecommerce: EcommerceDemo,
  chatbots: ChatbotDemo,
};

/** Each card that sits underneath the stack recedes by this much per card on top of it. */
const RECEDE_PER_CARD = 0.05;
const DESKTOP_QUERY = "(min-width: 1024px)";

interface ServiceCardProps {
  service: ServiceContent;
  index: number;
  total: number;
  progress: MotionValue<number>;
  cta: string;
}

function ServiceCard({ service, index, total, progress, cta }: ServiceCardProps) {
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const stacked = !reduceMotion && isDesktop;
  const Icon = SERVICE_ICONS[service.id];
  const Demo = DEMOS[service.id];
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * RECEDE_PER_CARD]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, index === total - 1 ? 0 : 0.45]);

  return (
    <div
      id={serviceAnchor(service.id)}
      className={`scroll-mt-24 ${stacked ? "sticky h-[calc(100svh-8rem)] max-h-[720px]" : ""}`}
      style={stacked ? { top: `calc(6rem + ${index * 1.25}rem)` } : undefined}
    >
      <motion.article
        style={stacked ? { scale } : undefined}
        className="relative grid h-full origin-top overflow-hidden rounded-[28px] border border-white/10 bg-ink-900 p-6 shadow-[0_-20px_60px_-20px_rgb(0_0_0/0.9)] sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12"
        aria-labelledby={`${serviceAnchor(service.id)}-title`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_15%_0%,rgb(255_255_255/0.09),transparent_70%)]"
        />
        <div className="relative flex flex-col justify-center">
          <div className="flex items-center gap-3 text-white/60">
            <span className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
              <Icon size={20} weight="light" aria-hidden="true" />
            </span>
            <span className="text-sm tabular-nums tracking-[0.2em]">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-white/20" aria-hidden="true" />
            <span className="text-sm">{service.title}</span>
          </div>
          <h3 id={`${serviceAnchor(service.id)}-title`} className="mt-6 text-[clamp(1.8rem,3.4vw,2.9rem)] leading-[1.05] font-medium tracking-[-0.03em] text-white">
            {service.headline}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/60 sm:text-lg">{service.description}</p>
          <ul className="mt-6 space-y-2.5">
            {service.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-[15px] text-white/80">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-ink-950">
                  <Check size={11} weight="bold" aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            onClick={() => track("contact_click", { location: "service_card", service: service.id })}
            className="group mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/25 px-5 text-[15px] text-white transition-colors hover:border-white hover:bg-white hover:text-ink-950"
          >
            {cta}
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
        <div className="relative mt-8 flex items-center lg:mt-0">
          <DemoScreen title={service.title} className="lg:aspect-auto lg:h-full">
            {(playing) => <Demo playing={playing} />}
          </DemoScreen>
        </div>
        {stacked && (
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        )}
      </motion.article>
    </div>
  );
}

export function Services() {
  const { t } = useLanguage();
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const items = t.services.items;

  return (
    <section id="servicios" aria-labelledby="services-title" className="relative scroll-mt-20 px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] tracking-[0.32em] text-white/50 uppercase">{t.services.eyebrow}</p>
          <h2 id="services-title" className="mt-4 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white">
            <BlurText text={t.services.title} />
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/55"
          >
            {t.services.intro}
          </motion.p>
        </div>

        <div ref={stackRef} className="mt-16 flex flex-col gap-6 lg:gap-[12svh]">
          {items.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              total={items.length}
              progress={scrollYProgress}
              cta={t.services.cta}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
