import { motion } from "motion/react";
import { CalendarCheck, PaperPlaneRight, Sparkle } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useLanguage } from "../i18n/LanguageContext";

/** Question, typing, answer with open times, time picked, typing, held booking confirmation. */
export const AI_TIMELINE = [900, 1100, 1700, 1100, 1100, 0] as const;
const STEP = { ask: 0, typing: 1, offer: 2, pick: 3, confirming: 4, booked: 5 } as const;
const PICKED_SLOT = 0;
const EASE = [0.22, 1, 0.36, 1] as const;

function Appear({ className, children }: { className: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Typing() {
  return (
    <Appear className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-mist px-3.5 py-3">
      {[0, 1, 2].map((i) => (
        <span key={i} className="animate-typing size-1.5 rounded-full bg-tone-500" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </Appear>
  );
}

const userBubble = "max-w-[82%] self-end rounded-2xl rounded-br-md bg-ink-950 px-3.5 py-2.5 text-[12.5px] leading-snug text-white";
const botBubble = "max-w-[86%] self-start rounded-2xl rounded-bl-md bg-mist px-3.5 py-2.5 text-[12.5px] leading-snug text-ink-950";

export function AiDemo({ step }: { step: number }) {
  const { t } = useLanguage();
  const copy = t.demo.ai;
  const [ask, offer, pick, done] = copy.messages;

  return (
    <div className="flex h-[430px] w-full max-w-[400px] flex-col overflow-hidden rounded-2xl bg-white text-ink-950 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex size-8 items-center justify-center rounded-full bg-ink-950 text-white">
          <Sparkle size={15} weight="fill" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold">{copy.assistant}</p>
          <p className="flex items-center gap-1.5 truncate text-[11px] text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            {copy.status}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3.5 py-3">
        <Appear className={userBubble}>{ask.text}</Appear>
        {step === STEP.typing && <Typing />}
        {step >= STEP.offer && (
          <Appear className={botBubble}>
            {offer.text}
            <span className="mt-2 flex gap-1.5">
              {copy.slots.map((slot, index) => {
                const picked = index === PICKED_SLOT && step >= STEP.pick;
                return (
                  <span
                    key={slot}
                    className={`rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors duration-300 ${
                      picked ? "border-ink-950 bg-ink-950 text-white" : "border-line bg-white text-ink-950"
                    }`}
                  >
                    {slot}
                  </span>
                );
              })}
            </span>
          </Appear>
        )}
        {step >= STEP.pick && <Appear className={userBubble}>{pick.text}</Appear>}
        {step === STEP.confirming && <Typing />}
        {step >= STEP.booked && (
          <Appear className={botBubble}>
            {done.text}
            <span className="mt-2 flex items-center gap-2.5 rounded-xl border border-line bg-white p-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-ink-950">
                <CalendarCheck size={16} weight="bold" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11.5px] font-semibold">{copy.booking.title}</span>
                <span className="block text-[10.5px] text-muted">{copy.booking.detail}</span>
              </span>
            </span>
          </Appear>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-line px-3 py-2.5">
        <span className="flex-1 truncate rounded-full bg-mist px-3 py-2 text-[11px] text-muted">{copy.inputPlaceholder}</span>
        <span className="flex size-8 items-center justify-center rounded-full bg-ink-950 text-white">
          <PaperPlaneRight size={13} weight="fill" />
        </span>
      </div>
    </div>
  );
}
