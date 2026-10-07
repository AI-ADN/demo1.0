import { AnimatePresence, motion } from "motion/react";
import { Globe, CheckCircle } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useSequence } from "../hooks/useSequence";

const TIMELINE = [800, 800, 900, 1000, 1500, 2600] as const;
const STEP = { blank: 0, nav: 1, hero: 2, cards: 3, mobile: 4, published: 5 } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: EASE },
};

export function WebDemo({ playing }: { playing: boolean }) {
  const { t } = useLanguage();
  const step = useSequence(TIMELINE, playing);

  return (
    <div className="relative w-full max-w-[480px]">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgb(14_13_16/0.45)]">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
          <Globe size={14} className="text-muted" />
          <span className="h-5 flex-1 rounded-md bg-mist" />
        </div>
        <div className="relative h-[220px] p-4 sm:h-[250px]">
          {step === STEP.blank && (
            <div className="absolute inset-4 grid grid-cols-6 gap-2 opacity-60">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="rounded border border-dashed border-tone-200" />
              ))}
            </div>
          )}
          <AnimatePresence>
            {step >= STEP.nav && (
              <motion.div key="nav" {...reveal} className="flex items-center justify-between">
                <span className="size-4 rounded-full bg-ink-950" />
                <div className="flex gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-line" />
                  <span className="h-1.5 w-8 rounded-full bg-line" />
                  <span className="h-1.5 w-10 rounded-full bg-tone-500" />
                </div>
              </motion.div>
            )}
            {step >= STEP.hero && (
              <motion.div key="hero" {...reveal} className="mt-5 rounded-xl bg-ink-950 p-4">
                <span className="block h-2.5 w-3/5 rounded-full bg-white/90" />
                <span className="mt-2 block h-2.5 w-2/5 rounded-full bg-white/45" />
                <span className="mt-4 block h-5 w-20 rounded-full bg-tone-300" />
              </motion.div>
            )}
            {step >= STEP.cards && (
              <motion.div key="cards" className="mt-3 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
                    className="rounded-lg bg-mist p-2"
                  >
                    <span className="block aspect-[4/3] rounded bg-tone-100" />
                    <span className="mt-2 block h-1.5 w-3/4 rounded-full bg-line" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {step >= STEP.mobile && (
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute -right-2 -bottom-6 w-[30%] rounded-[18px] border-4 border-ink-950 bg-white p-1.5 shadow-[0_20px_40px_-12px_rgb(14_13_16/0.5)] sm:-right-5"
          >
            <span className="mx-auto mb-1.5 block h-1 w-6 rounded-full bg-line" />
            <span className="block rounded-md bg-ink-950 p-1.5">
              <span className="block h-1.5 w-4/5 rounded-full bg-white/90" />
              <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-white/45" />
              <span className="mt-2 block h-2.5 w-10 rounded-full bg-tone-300" />
            </span>
            {[0, 1].map((i) => (
              <span key={i} className="mt-1.5 block rounded-md bg-mist p-1">
                <span className="block aspect-[4/2] rounded bg-tone-100" />
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= STEP.published && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute -bottom-5 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-ink-950 py-2 pr-4 pl-2.5 text-xs font-medium text-white shadow-lg"
          >
            <CheckCircle size={18} weight="fill" className="text-white" />
            {t.demo.web.published}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
