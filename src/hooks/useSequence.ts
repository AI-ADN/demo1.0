import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Steps through a looping timeline while `playing` is true.
 * Under reduced motion it returns the final step so the completed state stays readable.
 */
export function useSequence(durations: readonly number[], playing: boolean): number {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = window.setTimeout(() => {
      setStep((current) => (current + 1) % durations.length);
    }, durations[step]);
    return () => window.clearTimeout(timer);
  }, [step, playing, reduceMotion, durations]);

  return reduceMotion ? durations.length - 1 : step;
}
