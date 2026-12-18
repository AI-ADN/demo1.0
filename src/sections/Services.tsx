import { Goals } from "./Guidance";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { CARD_POINTS, type ServiceContent } from "../i18n/content";
import { BlurText } from "../components/BlurText";
import { ServiceDemo } from "../demos/ServiceDemo";
import { SERVICE_ICONS, serviceAnchor } from "../config/serviceIcons";
import { SERVICE_PATHS } from "../config/routes";
import { Link } from "../router";
import { track } from "../utils/analytics";

/** How much a card recedes once the next one has slid fully over it. */
const RECEDE = 0.04;
// Match the global scroll padding. Keep the upper edges visible on roomy screens.
const STACK_TOP = 5.5;
const PEEK = 0.7;

interface ServiceCardProps {
  service: ServiceContent;
  index: number;
  total: number;
  stacked: boolean;
}

function ServiceCard({ service, index, total, stacked }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.id];
  const isLast = index === total - 1;
  const card = useRef<HTMLDivElement>(null);

  // Tall cards scroll through their full content before their bottom edge pins.
  // Measure the untransformed wrapper so fonts, zoom and demo changes are safe.
  useEffect(() => {
    const node = card.current;
    if (!node || !stacked) return;
    const observer = new ResizeObserver(([entry]) => {
      node.style.setProperty("--card-height", entry.contentRect.height + "px");
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [stacked]);
  const anchor = serviceAnchor(service.id);
  /** Sits where the next card begins, so its progress tracks how far that card has slid over this one. */
  const nextRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress: covered } = useScroll({ target: nextRef, offset: ["start end", "start start"] });
  const scale = useTransform(covered, [0, 1], [1, 1 - RECEDE]);
  const dim = useTransform(covered, [0.4, 1], [0, 0.55]);

  return (
    <>
      <span
        id={anchor}
        aria-hidden="true"
        className="block"
        style={stacked ? { scrollMarginTop: `calc(${index * PEEK}rem)` } : undefined}
      />
      <div
        ref={card}
        className={stacked ? "sticky mb-6 lg:mb-[6svh]" : "mb-6"}
        style={stacked ? {
          top: "min(" + (STACK_TOP + index * PEEK) + "rem, calc(100svh - var(--card-height, 0px) - 1rem))",
        } : undefined}
        onFocusCapture={(event) => {
          // Keyboard users may tab back to a card underneath a later one.
          if (!stacked || !event.target.matches(":focus-visible")) return;
          const rect = event.target.getBoundingClientRect();
          const front = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
          if (!event.target.contains(front) || rect.top < 80) {
            document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
            event.target.scrollIntoView({ block: "nearest", behavior: "instant" });
          }
        }}
      >
        <motion.article
          aria-labelledby={`${anchor}-title`}
          style={stacked && !isLast ? { scale } : undefined}
          className="relative grid min-w-0 origin-top grid-cols-1 gap-5 overflow-hidden rounded-[28px] border border-white/10 bg-ink-900 p-4 shadow-[0_-24px_60px_-24px_rgb(0_0_0/0.85)] sm:gap-8 sm:p-7 lg:grid-cols-2 lg:items-center lg:gap-10 xl:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_45%_at_15%_0%,rgb(255_255_255/0.08),transparent_70%)]"
          />
          <div className="relative flex flex-col justify-center">
            <p className="flex items-center gap-3.5 text-[19px] leading-tight font-medium tracking-[-0.01em] text-white sm:text-[21px]">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-white">
                <Icon size={22} weight="regular" aria-hidden="true" />
              </span>
              {service.name}
            </p>
            <h3 id={`${anchor}-title`} className="mt-4 text-[clamp(1.7rem,3.1vw,2.6rem)] leading-[1.06] font-medium tracking-[-0.03em] text-white">
              {service.headline}
            </h3>
            <p className="mt-3 max-w-[34rem] text-base leading-relaxed text-white/70 sm:text-[17px]">{service.description}</p>
            <ul className="mt-4 grid gap-2 sm:mt-6 sm:gap-2.5">
              {service.points.slice(0, CARD_POINTS).map((point) => (
                <li key={point} className="flex items-start gap-3 max-sm:[&:nth-child(n+3)]:hidden text-[15px] leading-snug text-white/85">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-white/20 text-white">
                    <Check size={11} weight="bold" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href={SERVICE_PATHS[service.id]}
              onClick={() => track("service_viewed", { service: service.id, location: "service_card" })}
              className="group mt-5 inline-flex max-w-full sm:mt-7 min-h-11 w-fit items-center gap-2 rounded-full border border-accent bg-accent/10 px-5 text-[15px] font-semibold text-accent transition-colors hover:bg-accent hover:text-ink-950"
            >
              {service.link}
              <ArrowRight size={15} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="relative min-w-0 lg:self-stretch">
            <ServiceDemo id={service.id} className="lg:h-full" />
          </div>
          {stacked && !isLast && (
            <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink-950" />
          )}
        </motion.article>
      </div>
      <span ref={nextRef} aria-hidden="true" className="block" />
    </>
  );
}

export function Services() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const stacked = !reduceMotion;
  const items = t.services.items;

  return (
    <section id="servicios" aria-labelledby="services-title" className="relative px-5 pt-12 pb-8 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-[1240px]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="services-title" className="text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] font-medium tracking-[-0.035em] text-white">
            <BlurText text={t.services.title} />
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">{t.services.intro}</p>
        </div>

        <Goals />
        <div className="mt-10 flow-root sm:mt-16">
          {items.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} total={items.length} stacked={stacked} />
          ))}
        </div>
      </div>
    </section>
  );
}
