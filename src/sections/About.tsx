import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";
import { BlurText } from "../components/BlurText";

const EASE = [0.22, 1, 0.36, 1] as const;

function LitWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** The statement brightens word by word as it passes under the "spotlight" of the viewport. */
function LitStatement({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  const className =
    "mx-auto max-w-4xl text-center text-[clamp(1.6rem,3.8vw,3rem)] leading-[1.15] font-medium tracking-[-0.03em] text-white";

  if (reduceMotion) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <LitWord
          key={`${word}-${index}`}
          word={word}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
        />
      ))}
    </p>
  );
}

export function About() {
  const { t } = useLanguage();

  return (
    <section id="nosotros" aria-labelledby="about-title" className="relative scroll-mt-20 overflow-hidden px-5 py-28 sm:px-8 sm:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[70%] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_35%_60%_at_50%_12%,rgb(255_255_255/0.08),transparent_75%)] [mask-image:linear-gradient(to_bottom,transparent,black_25%)]"
      />
      <div className="relative mx-auto max-w-[1240px]">
        <p className="text-center text-[11px] tracking-[0.32em] text-white/50 uppercase">{t.about.eyebrow}</p>
        <div className="mt-8">
          <LitStatement text={t.about.statement} />
        </div>

        <h2 id="about-title" className="mt-28 text-center text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.03em] text-white">
          <BlurText text={t.about.title} />
        </h2>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <motion.span
            aria-hidden="true"
            className="absolute top-6 right-[16%] left-[16%] hidden h-px origin-left bg-gradient-to-r from-white/5 via-white/40 to-white/5 md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          {t.about.steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.2 + index * 0.18, ease: EASE }}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-ink-950 text-sm tabular-nums text-white shadow-[0_0_30px_rgb(255_255_255/0.12)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-medium text-white">{step.title}</h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-white/55">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
