import { AnimatePresence, motion } from "motion/react";
import {
  CalendarBlank,
  CheckCircle,
  ClipboardText,
  EnvelopeSimple,
  Lightning,
  MapPin,
  type Icon,
} from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useSequence } from "../hooks/useSequence";

const TIMELINE = [1000, 1200, 1600, 2800] as const;
const STEP = { nodes: 0, connect: 1, event: 2, result: 3 } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

const CENTER = { x: 200, y: 150 };
/** Node positions in the 400×300 SVG viewBox; order matches `demo.integrations.nodes`. */
const NODES: { x: number; y: number; icon: Icon }[] = [
  { x: 70, y: 62, icon: MapPin },
  { x: 330, y: 62, icon: EnvelopeSimple },
  { x: 330, y: 238, icon: CalendarBlank },
  { x: 70, y: 238, icon: ClipboardText },
];
const FORM_NODE = 3;
const EMAIL_NODE = 1;

function Pulse({ from, to }: { from: { x: number; y: number }; to: { x: number; y: number } }) {
  return (
    <motion.circle
      r={5}
      fill="white"
      initial={{ cx: from.x, cy: from.y, opacity: 0 }}
      animate={{ cx: to.x, cy: to.y, opacity: [0, 1, 1, 0] }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    />
  );
}

export function IntegrationsDemo({ playing }: { playing: boolean }) {
  const { t } = useLanguage();
  const copy = t.demo.integrations;
  const step = useSequence(TIMELINE, playing);

  return (
    <div className="relative aspect-[4/3] w-full max-w-[460px]">
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full overflow-visible">
        {NODES.map((node, index) => (
          <motion.line
            key={index}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={node.x}
            y2={node.y}
            stroke="white"
            strokeOpacity={0.85}
            strokeWidth={1.5}
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: step >= STEP.connect ? 1 : 0 }}
            transition={{ delay: index * 0.12, duration: 0.7, ease: EASE }}
          />
        ))}
        {step === STEP.event && <Pulse from={NODES[FORM_NODE]} to={CENTER} />}
        {step === STEP.result && <Pulse from={CENTER} to={NODES[EMAIL_NODE]} />}
      </svg>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border border-white/20 bg-ink-950 px-4 py-3 text-white shadow-[0_20px_40px_-12px_rgb(14_13_16/0.6)]"
      >
        <Lightning size={22} weight="fill" className="text-tone-300" />
        <span className="text-[11px] font-medium whitespace-nowrap sm:text-xs">{copy.center}</span>
      </motion.div>

      {NODES.map((node, index) => {
        const NodeIcon = node.icon;
        const active =
          (index === FORM_NODE && step === STEP.event) || (index === EMAIL_NODE && step === STEP.result);
        return (
          <motion.div
            key={copy.nodes[index]}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: active ? 1.08 : 1, opacity: 1 }}
            transition={{ delay: step === STEP.nodes ? 0.1 + index * 0.1 : 0, duration: 0.45, ease: EASE }}
            style={{ left: `${(node.x / 400) * 100}%`, top: `${(node.y / 300) * 100}%` }}
            className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl px-3 py-2 shadow-md transition-colors duration-300 ${
              active ? "bg-ink-950 text-white ring-1 ring-white/40" : "bg-white text-ink-950"
            }`}
          >
            <NodeIcon size={16} weight={active ? "fill" : "regular"} />
            <span className="text-[11px] font-medium sm:text-xs">{copy.nodes[index]}</span>
          </motion.div>
        );
      })}

      <div className="absolute inset-x-0 -bottom-3 flex justify-center">
        <AnimatePresence mode="wait">
          {step >= STEP.event && (
            <motion.div
              key={step === STEP.result ? "result" : "event"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2.5 text-[11px] font-medium text-ink-950 shadow-lg sm:text-xs"
            >
              {step === STEP.result ? (
                <CheckCircle size={18} weight="fill" className="text-signal" />
              ) : (
                <ClipboardText size={18} className="text-tone-600" />
              )}
              {step === STEP.result ? copy.result : copy.event}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
