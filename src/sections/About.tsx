import { reasons } from "../i18n/projectGuide";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Info } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { BlurText } from "../components/BlurText";

const EASE = [0.22, 1, 0.36, 1] as const;

function LitWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** The statement brightens word by word as it passes under the "spotlight" of the viewport. */
function LitStatement({ text }: { text: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");

  const className =
    "mx-auto max-w-4xl text-center text-[clamp(1.45rem,3vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-white";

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
  const { t, lang } = useLanguage();
  const why = reasons[lang];
  const copy = t.about;

  return (
    <section id="nosotros" aria-labelledby="studio-title" className="relative overflow-clip px-5 py-12 sm:px-8 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[60%] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_35%_60%_at_50%_12%,rgb(255_255_255/0.07),transparent_75%)] [mask-image:linear-gradient(to_bottom,transparent,black_25%)]"
      />
      <div className="relative mx-auto max-w-[1240px]">
        <h2 id="studio-title" className="text-center text-[12px] tracking-[0.28em] text-white/60 uppercase">{copy.eyebrow}</h2>
        <div className="mt-6">
          <LitStatement text={copy.statement} />
        </div>

        <section aria-labelledby="why-title" className="mt-14 grid gap-8 border-t border-white/15 py-12 sm:mt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-16">
          <h2 id="why-title" className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.03em]">
            {why.title}
          </h2>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {why.items.map(([title, detail]) => (
              <li key={title}>
                <h3 className="text-lg font-medium text-accent">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <div id="proceso" className="grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="about-title" className="text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white">
              <BlurText text={copy.title} />
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70 sm:text-[17px]">{copy.intro}</p>
            <p className="mt-6 flex max-w-md items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/75">
              <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              {copy.supportNote}
            </p>
          </div>

          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {copy.steps.map((step, index) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: EASE }}
                className="relative border-t border-white/12 pt-4 pb-5"
              >
                <span className="text-[13px] font-medium tabular-nums text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg leading-snug font-medium text-pretty text-white">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
