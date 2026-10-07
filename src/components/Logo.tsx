import { motion, useReducedMotion } from "motion/react";

const SQUARE = { width: 15, height: 15, rx: 1.5 };

/** Two overlapping squares — the marks slide apart into place once on load. */
export function Logo({ animate = false }: { animate?: boolean }) {
  const reduceMotion = useReducedMotion();
  const from = animate && !reduceMotion;

  return (
    <svg viewBox="0 0 28 28" fill="none" className="size-7" aria-hidden="true">
      <motion.rect
        x="2"
        y="2"
        {...SQUARE}
        stroke="currentColor"
        strokeWidth="1.6"
        initial={from ? { x: 4.5, y: 4.5, opacity: 0 } : false}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.rect
        x="11"
        y="11"
        {...SQUARE}
        stroke="currentColor"
        strokeWidth="1.6"
        initial={from ? { x: -4.5, y: -4.5, opacity: 0 } : false}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
