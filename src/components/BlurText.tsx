import { motion, useReducedMotion } from "motion/react";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Word-by-word reveal from soft blur to sharp — the copy "comes into focus" like the spotlight. */
export function BlurText({ text, className = "", delay = 0, immediate = false }: BlurTextProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) return <span className={className}>{text}</span>;

  const hidden = { opacity: 0, y: "0.35em", filter: "blur(10px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block whitespace-pre"
          initial={hidden}
          {...(immediate ? { animate: shown } : { whileInView: shown, viewport: { once: true, amount: 0.6 } })}
          transition={{ duration: 0.9, delay: delay + index * 0.07, ease: EASE }}
        >
          {index < words.length - 1 ? `${word} ` : word}
        </motion.span>
      ))}
    </span>
  );
}
