import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Steps once through a timeline while `playing` is true and holds the last step.
 * `durations[i]` is how long step `i` stays on screen; the last value is ignored.
 * Under reduced motion it returns the final step so the completed state stays readable.
 */
export function useSequence(durations: readonly number[], playing: boolean) {
  const reduceMotion = useReducedMotion();
  const last = durations.length - 1;
  const [step, setStep] = useState(0);

  const remaining = useRef(durations[0]);
  useEffect(() => {
    if (!playing || reduceMotion || step >= last) return;
    const started = performance.now();
    let completed = false;
    const timer = window.setTimeout(() => {
      completed = true;
      remaining.current = durations[step + 1];
      setStep(step + 1);
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      if (!completed) remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [step, last, playing, reduceMotion, durations]);

  const restart = useCallback(() => {
    remaining.current = durations[0];
    setStep(0);
  }, [durations]);
  const current = reduceMotion ? last : step;

  return { step: current, done: current === last, restart };
}
