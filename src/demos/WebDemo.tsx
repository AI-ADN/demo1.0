import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Buildings, CheckCircle, Coffee, GraduationCap, type Icon } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";

/** Site frame, hero, services, phone version, then the held "adapted" note. */
export const WEB_TIMELINE = [600, 800, 900, 1100, 0] as const;
const STEP = { frame: 0, hero: 1, tiles: 2, mobile: 3, adapted: 4 } as const;
const EASE = [0.22, 1, 0.36, 1] as const;
const TILE_ICONS: Icon[] = [Coffee, GraduationCap, Buildings];

function Reveal({ show, delay = 0, className, children }: { show: boolean; delay?: number; className?: string; children: ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.45, delay: show ? delay : 0, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WebDemo({ step }: { step: number }) {
  const { t } = useLanguage();
  const copy = t.demo.web;

  return (
    <div className="relative w-full max-w-[540px] pb-6">
      <div className="mr-[13%] overflow-hidden rounded-xl bg-white text-ink-950 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)]">
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-tone-200" />
          ))}
          <span className="ml-2 h-4 flex-1 rounded bg-mist" />
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[12px] font-semibold">
              <span className="size-3.5 rounded-[4px] bg-ink-950" />
              {copy.brand}
            </span>
            <span className="flex items-center gap-2.5 text-[11px] text-muted">
              <span className="hidden gap-2.5 sm:flex">
                {copy.nav.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </span>
              <span className="rounded-full border border-ink-950 px-2 py-0.5 text-ink-950">{copy.contact}</span>
            </span>
          </div>

          <Reveal show={step >= STEP.hero} className="mt-5">
            <p className="max-w-[78%] text-[19px] leading-[1.12] font-semibold tracking-[-0.02em] sm:text-[21px]">{copy.heroTitle}</p>
            <p className="mt-2 max-w-[80%] text-[12px] leading-snug text-muted">{copy.heroText}</p>
            <span className="mt-3 inline-flex rounded-full bg-ink-950 px-3 py-1.5 text-[11px] font-medium text-white">{copy.heroCta}</span>
          </Reveal>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {copy.tiles.map((tile, index) => {
              const TileIcon = TILE_ICONS[index];
              return (
                <Reveal key={tile} show={step >= STEP.tiles} delay={index * 0.08}>
                  <span className="flex aspect-[4/3] items-center justify-center rounded-lg bg-mist text-tone-500">
                    <TileIcon size={20} />
                  </span>
                  <span className="mt-1.5 block text-[11px] leading-tight font-medium">{tile}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={step >= STEP.mobile ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="absolute right-0 bottom-0 w-[34%] rounded-[22px] border-[5px] border-ink-700 bg-white p-2.5 text-ink-950 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.8)]"
      >
        <span className="mx-auto block h-1 w-7 rounded-full bg-line" />
        <span className="mt-2 flex items-center gap-1 text-[9px] font-semibold">
          <span className="size-2 rounded-[2px] bg-ink-950" />
          {copy.brand}
        </span>
        <p className="mt-2 text-[11px] leading-[1.15] font-semibold tracking-[-0.01em]">{copy.heroTitle}</p>
        <span className="mt-2 flex justify-center rounded-full bg-ink-950 py-1 text-[8.5px] font-medium text-white">{copy.heroCta}</span>
        {copy.tiles.slice(0, 2).map((tile) => (
          <span key={tile} className="mt-1.5 flex items-center gap-1.5 rounded-md bg-mist p-1.5 text-[9px] font-medium">
            <span className="size-3 rounded-[3px] bg-tone-200" />
            {tile}
          </span>
        ))}
      </motion.div>

      <motion.div
        initial={false}
        animate={step >= STEP.adapted ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="absolute bottom-0 left-0 flex items-center gap-2 rounded-full border border-white/12 bg-ink-950/95 py-1.5 pr-3.5 pl-2 text-[12px] font-medium text-white"
      >
        <CheckCircle size={16} weight="fill" className="text-accent" />
        {copy.adapted}
      </motion.div>
    </div>
  );
}
