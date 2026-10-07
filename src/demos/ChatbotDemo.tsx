import { motion } from "motion/react";
import { PaperPlaneRight, Sparkle } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useSequence } from "../hooks/useSequence";
import type { ChatMessage } from "../i18n/content";

const TIMELINE = [900, 1100, 2000, 1100, 1000, 3000] as const;
/** Step at which each message becomes visible, aligned with `TIMELINE`. */
const MESSAGE_STEPS = [0, 2, 3, 5] as const;
const TYPING_STEPS: readonly number[] = [1, 4];
const EASE = [0.22, 1, 0.36, 1] as const;

function Bubble({ message }: { message: ChatMessage }) {
  const isBot = message.from === "bot";
  const words = message.text.split(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[12px] leading-snug sm:text-[13px] ${
        isBot ? "self-start rounded-bl-md bg-mist text-ink-950" : "self-end rounded-br-md bg-ink-950 text-white"
      }`}
    >
      {isBot
        ? words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 + index * 0.045, duration: 0.2 }}
            >
              {word}{" "}
            </motion.span>
          ))
        : message.text}
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-mist px-3.5 py-3"
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-typing size-1.5 rounded-full bg-tone-600"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </motion.div>
  );
}

export function ChatbotDemo({ playing }: { playing: boolean }) {
  const { t } = useLanguage();
  const copy = t.demo.chatbot;
  const step = useSequence(TIMELINE, playing);
  const visible = copy.messages.filter((_, index) => step >= MESSAGE_STEPS[index]);

  return (
    <div className="flex h-full max-h-[330px] w-full max-w-[380px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgb(14_13_16/0.45)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-ink-950 text-tone-300">
          <Sparkle size={16} weight="fill" />
        </span>
        <div>
          <p className="text-[13px] font-semibold text-ink-950">{copy.assistant}</p>
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <span className="size-1.5 rounded-full bg-signal" />
            {copy.online}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-4 py-3">
        {visible.map((message) => (
          <Bubble key={message.text} message={message} />
        ))}
        {TYPING_STEPS.includes(step) && <TypingIndicator />}
      </div>

      <div className="flex items-center gap-2 border-t border-line px-3 py-2.5">
        <span className="flex-1 truncate rounded-full bg-mist px-3 py-2 text-[11px] text-muted">{copy.inputPlaceholder}</span>
        <span className="flex size-8 items-center justify-center rounded-full bg-tone-600 text-white">
          <PaperPlaneRight size={14} weight="fill" />
        </span>
      </div>
    </div>
  );
}
