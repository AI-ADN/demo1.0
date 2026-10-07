import { useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { usePageVisible } from "../hooks/usePageVisible";
import { ErrorBoundary } from "../components/ErrorBoundary";

interface DemoScreenProps {
  title: string;
  children: (playing: boolean) => ReactNode;
  className?: string;
}

/** Spotlit stage for the looping service demos: plays only while visible and exposes a pause control. */
export function DemoScreen({ title, children, className = "" }: DemoScreenProps) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const pageVisible = usePageVisible();
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const playing = inView && pageVisible && !paused;

  return (
    <figure
      ref={ref}
      className={`relative isolate aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-white/10 bg-ink-900 sm:aspect-[5/4] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgb(255_255_255/0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgb(255_255_255/0.08),transparent_70%)]"
      />
      <figcaption className="absolute top-4 left-4 z-20 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-white/75 uppercase backdrop-blur">
        {t.demo.label} · {title}
      </figcaption>
      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? t.demo.play : t.demo.pause}
          className="absolute top-3 right-3 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/80"
        >
          {paused ? <Play size={16} weight="fill" aria-hidden="true" /> : <Pause size={16} weight="fill" aria-hidden="true" />}
        </button>
      )}
      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-5 pt-14 sm:p-8 sm:pt-16">
        <ErrorBoundary fallback={null}>{children(playing)}</ErrorBoundary>
      </div>
    </figure>
  );
}
