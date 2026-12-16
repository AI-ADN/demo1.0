import { useRef, useState, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ArrowCounterClockwise, Pause, Play } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { usePageVisible } from "../hooks/usePageVisible";
import { useSequence } from "../hooks/useSequence";
import { ErrorBoundary } from "../components/ErrorBoundary";

interface DemoScreenProps {
  /** Visible tag that marks the demo as an example. */
  label: string;
  /** Full text alternative of the story the animation tells. */
  description: string;
  timeline: readonly number[];
  children: (step: number) => ReactNode;
  className?: string;
}

/**
 * Spotlit stage for the service demos. The sequence plays once when it scrolls into view,
 * holds its final state and can be paused or replayed.
 */
export function DemoScreen({ label, description, timeline, children, className = "" }: DemoScreenProps) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const pageVisible = usePageVisible();
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const playing = inView && pageVisible && !paused;
  const { step, done, restart } = useSequence(timeline, playing);

  const control = done
    ? { label: t.demo.replay, icon: <ArrowCounterClockwise size={16} weight="bold" aria-hidden="true" /> }
    : paused
      ? { label: t.demo.play, icon: <Play size={16} weight="fill" aria-hidden="true" /> }
      : { label: t.demo.pause, icon: <Pause size={16} weight="fill" aria-hidden="true" /> };

  const onControl = () => {
    if (done) {
      setPaused(false);
      restart();
    } else {
      setPaused((value) => !value);
    }
  };

  return (
    <figure
      ref={ref}
      data-playing={playing}
      className={`relative isolate flex w-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-ink-900 ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgb(255_255_255/0.13),transparent_70%)]"
      />
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <figcaption className="rounded-full border border-white/12 bg-black/40 px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/80">
          <span aria-hidden="true">{label}</span>
          <span className="sr-only">{description}</span>
        </figcaption>
        {!reduceMotion && (
          <button
            type="button"
            onClick={onControl}
            aria-label={control.label}
            title={control.label}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/12 bg-black/40 text-white transition-colors hover:border-white/30 hover:bg-black/70"
          >
            {control.icon}
          </button>
        )}
      </div>
      <div aria-hidden="true" className="flex flex-1 items-center justify-center px-4 pt-5 pb-6 sm:px-8 sm:pb-8">
        <ErrorBoundary fallback={null}>{children(step)}</ErrorBoundary>
      </div>
    </figure>
  );
}
