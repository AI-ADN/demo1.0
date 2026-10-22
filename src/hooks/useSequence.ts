import { useCallback, useEffect, useState } from "react";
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

  useEffect(() => {
    if (!playing || reduceMotion || step >= last) return;
    const timer = window.setTimeout(() => setStep((current) => current + 1), durations[step]);
    return () => window.clearTimeout(timer);
  }, [step, last, playing, reduceMotion, durations]);

  const restart = useCallback(() => setStep(0), []);
  const current = reduceMotion ? last : step;

  return { step: current, done: current === last, restart };
}
