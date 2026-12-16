import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { BlurText } from "../components/BlurText";
import { HeroEcosystem } from "../components/HeroEcosystem";
import { SERVICE_ICONS, serviceAnchor } from "../config/serviceIcons";
import { track } from "../utils/analytics";

const EASE = [0.22, 1, 0.36, 1] as const;
const PARALLAX_MAX = 14;

export function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [connected, setConnected] = useState(false);

  const parallaxXRaw = useMotionValue(0);
  const parallaxYRaw = useMotionValue(0);
  const parallaxX = useSpring(parallaxXRaw, { stiffness: 35, damping: 22 });
  const parallaxY = useSpring(parallaxYRaw, { stiffness: 35, damping: 22 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    parallaxXRaw.set(x * PARALLAX_MAX);
    parallaxYRaw.set(y * PARALLAX_MAX);
  };

  const resetParallax = () => {
    parallaxXRaw.set(0);
    parallaxYRaw.set(0);
  };

  const enter = (delay: number, y = 18) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: EASE },
        };

  const [lineOne, lineTwo] = t.hero.title;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetParallax}
        className="relative flex min-h-svh flex-col overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <HeroEcosystem
            onConnectedChange={setConnected}
            parallaxX={reduceMotion ? undefined : parallaxX}
            parallaxY={reduceMotion ? undefined : parallaxY}
          />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgb(0_0_0/0.55)_0%,transparent_72%)]" />
        </div>

        <div className="relative z-10 flex min-h-svh flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-24 pb-8 text-center">
            <motion.p {...enter(0.15, 8)} className="flex items-center gap-3 text-[13px] text-white/70 sm:text-sm">
              <span aria-hidden="true" className="h-px w-6 bg-white/30 sm:w-10" />
              {t.hero.brandLine}
              <span aria-hidden="true" className="h-px w-6 bg-white/30 sm:w-10" />
            </motion.p>
            <h1
              id="hero-title"
              className="mt-6 text-[clamp(2.55rem,min(6.6vw,9svh),5rem)] leading-[1.02] font-medium tracking-[-0.04em] text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.65)]"
            >
              <BlurText text={lineOne} immediate delay={0.25} className="sm:block" />{" "}
              <BlurText text={lineTwo} immediate delay={0.45} className="sm:block" />
            </h1>
            <motion.p
              {...enter(0.9)}
              className="mx-auto mt-6 max-w-[40rem] text-[clamp(1rem,1.6vw,1.2rem)] leading-relaxed text-white/80 drop-shadow-[0_1px_16px_rgb(0_0_0/0.6)]"
            >
              {t.hero.description}
            </motion.p>
            <motion.div {...enter(1.05)} className="relative z-20 mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contacto"
                onClick={() => track("contact_click", { location: "hero" })}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-[0.98] sm:w-auto"
              >
                {t.hero.primaryCta}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#servicios"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/35 bg-black/30 px-6 text-[15px] text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10 sm:w-auto"
              >
                {t.hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          <nav aria-label={t.hero.servicesNav} className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-5 sm:px-8 sm:pb-7">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 hidden h-px overflow-hidden bg-white/12 md:block">
              {!reduceMotion && connected && (
                <motion.span
                  className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-accent to-transparent"
                  initial={{ left: "-25%" }}
                  animate={{ left: "100%" }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                />
              )}
            </div>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1 md:grid-cols-5 md:gap-x-0">
              {t.services.items.map((service, index) => {
                const Icon = SERVICE_ICONS[service.id];
                return (
                  <motion.li key={service.id} {...enter(1.5 + index * 0.1, 12)} className="relative last:col-span-2 md:pt-3 md:last:col-span-1">
                    <a
                      href={`#${serviceAnchor(service.id)}`}
                      onClick={() => track("service_viewed", { service: service.id, location: "hero_bar" })}
                      className="group flex min-h-14 items-center justify-between gap-1 rounded-xl px-1 lg:px-3 py-2 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <motion.span
                          aria-hidden="true"
                          initial={false}
                          animate={
                            reduceMotion
                              ? undefined
                              : connected
                                ? { color: "#ffffff", filter: "drop-shadow(0 0 8px rgb(255 255 255 / 0.55))" }
                                : { color: "rgba(255,255,255,0.75)", filter: "drop-shadow(0 0 0 rgb(255 255 255 / 0))" }
                          }
                          transition={{ duration: 0.6, delay: connected ? 0.2 + index * 0.3 : 0 }}
                          className="inline-flex"
                        >
                          <Icon size={22} weight="light" />
                        </motion.span>
                        <span className="flex flex-col text-left">
                          <span className="text-[11px] tracking-[0.06em] text-white/55">{service.role}</span>
                          <span className="text-[14px] leading-tight sm:text-[15px]">{service.short}</span>
                        </span>
                      </span>
                      <ArrowRight size={14} aria-hidden="true" className="hidden text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white lg:block" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
