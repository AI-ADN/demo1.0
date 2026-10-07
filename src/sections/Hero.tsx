import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, ArrowUpRight, CaretDown } from "@phosphor-icons/react";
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
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_38%,rgb(0_0_0/0.35)_0%,transparent_68%)]" />
        </div>

        <div className="relative z-10 flex min-h-svh flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 pt-24 pb-6 text-center sm:pt-[max(5.5rem,11svh)]">
            <h1
              id="hero-title"
              className="text-[clamp(2.1rem,min(6.2vw,8.5svh),4.4rem)] leading-[1.02] font-medium tracking-[-0.035em] text-white drop-shadow-[0_2px_24px_rgb(0_0_0/0.65)]"
            >
              <BlurText text={t.hero.lines[0]} immediate delay={0.25} className="block" />
              <BlurText text={t.hero.lines[1]} immediate delay={0.45} className="block" />
            </h1>
            <motion.p
              {...enter(0.9)}
              className="mx-auto mt-4 max-w-2xl text-[clamp(1rem,1.9vw,1.3rem)] text-white/70 drop-shadow-[0_1px_16px_rgb(0_0_0/0.5)]"
            >
              {t.hero.subtitle.muted} <span className="text-white">{t.hero.subtitle.strong}</span>
            </motion.p>
            <motion.div {...enter(1.05)} className="relative z-20 mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contacto"
                onClick={() => track("contact_click", { location: "hero" })}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-ink-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
              >
                {t.hero.primaryCta}
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#servicios"
                className="inline-flex min-h-11 items-center rounded-full border border-white/35 bg-black/25 px-6 text-[15px] text-white/90 backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/10 hover:text-white"
              >
                {t.hero.secondaryCta}
              </a>
            </motion.div>
          </div>

          <div className="relative z-10 pb-4 sm:pb-6">
            <motion.a
              href="#servicios"
              {...enter(1.6, 8)}
              className="mx-auto flex w-fit flex-col items-center gap-2 text-[10px] [@media(max-height:760px)]:hidden tracking-[0.32em] text-white/50 uppercase transition-colors hover:text-white/80"
            >
              {t.hero.caption}
              <span aria-hidden="true" className="flex flex-col items-center">
                <span className="h-5 w-px bg-gradient-to-b from-transparent to-white/50" />
                <CaretDown size={12} className="motion-safe:animate-bounce" />
              </span>
            </motion.a>

            <nav aria-label={t.hero.servicesNav} className="mx-auto mt-3 max-w-[1400px] px-5 sm:mt-5 sm:px-8">
              <ul className="grid grid-cols-2 gap-y-1 md:grid-cols-4">
                {t.services.items.map((service, index) => {
                  const Icon = SERVICE_ICONS[service.id];
                  return (
                    <motion.li
                      key={service.id}
                      {...enter(1.75 + index * 0.1, 12)}
                      className="relative md:border-l md:border-white/12 md:first:border-l-0"
                    >
                      <a
                        href={`#${serviceAnchor(service.id)}`}
                        onClick={() => track("service_viewed", { service: service.id, location: "hero_bar" })}
                        className="group flex min-h-12 items-center justify-between gap-3 rounded-xl px-3 py-2 text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        <span className="flex items-center gap-3 text-[15px]">
                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={
                              reduceMotion
                                ? undefined
                                : connected
                                  ? { color: "#ffffff", filter: "drop-shadow(0 0 8px rgb(255 255 255 / 0.65))" }
                                  : { color: "rgba(255,255,255,0.75)", filter: "drop-shadow(0 0 0 rgb(255 255 255 / 0))" }
                            }
                            transition={{ duration: 0.6, delay: connected ? index * 0.12 : 0 }}
                            className="inline-flex"
                          >
                            <Icon size={22} weight="light" />
                          </motion.span>
                          {service.title}
                        </span>
                        <ArrowRight size={14} aria-hidden="true" className="text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
