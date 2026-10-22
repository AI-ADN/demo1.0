import { BellRinging, CalendarCheck, Check, EnvelopeSimple, Tray, UserPlus, type Icon } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";

/** Intro, one beat per stage, then the held "all done" state. */
export const FLOW_TIMELINE = [700, 1150, 1150, 1150, 1150, 1150, 0] as const;

const STAGE_ICONS: Icon[] = [Tray, UserPlus, CalendarCheck, EnvelopeSimple, BellRinging];

type StageState = "pending" | "active" | "done";

/**
 * A sample request moving through five connected tools. Vertical by default; the stages line up
 * horizontally once the container is wide enough to keep every label readable.
 */
export function FlowDemo({ step }: { step: number }) {
  const { t } = useLanguage();
  const copy = t.demo.flow;
  const complete = step === FLOW_TIMELINE.length - 1;

  const stateOf = (index: number): StageState => (step > index + 1 ? "done" : step === index + 1 ? "active" : "pending");

  return (
    <div className="@container w-full">
      <div className="flex flex-col items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-[0.08em] text-white/55 uppercase">{copy.requestLabel}</p>
          <p className="mt-0.5 text-[15px] leading-snug font-medium text-white">
            {copy.requestPerson}
            <span className="hidden font-normal text-white/60 @md:inline"> · </span>
            <span className="block font-normal text-white/60 @md:inline">{copy.requestDetail}</span>
          </p>
        </div>
        <span
          className={`inline-flex min-h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors duration-300 ${
            complete ? "bg-accent text-ink-950" : "border border-white/15 text-white/85"
          }`}
        >
          {complete && <Check size={12} weight="bold" />}
          {copy.statuses[Math.min(step, copy.statuses.length - 1)]}
        </span>
      </div>

      <ol className="mt-4 grid gap-0 @3xl:mt-6 @3xl:grid-cols-5 @3xl:gap-3">
        {copy.stages.map((stage, index) => {
          const state = stateOf(index);
          const StageIcon = STAGE_ICONS[index];
          const isLast = index === copy.stages.length - 1;
          return (
            <li key={stage.title} className="relative grid grid-cols-[2.25rem_1fr] gap-x-3 pb-3.5 last:pb-0 @3xl:grid-cols-1 @3xl:gap-y-3 @3xl:pb-0">
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-[1.0625rem] w-px bg-white/12 @3xl:top-[1.0625rem] @3xl:right-[-0.75rem] @3xl:bottom-auto @3xl:left-11 @3xl:h-px @3xl:w-auto"
                >
                  <span
                    className={`block h-full w-full origin-top bg-accent transition-transform duration-500 ease-out @3xl:origin-left ${
                      state === "done" ? "scale-100" : "scale-y-0 @3xl:scale-x-0 @3xl:scale-y-100"
                    }`}
                  />
                </span>
              )}
              <span
                className={`relative z-10 flex size-9 items-center justify-center rounded-full border transition-colors duration-300 ${
                  state === "done"
                    ? "border-accent bg-accent text-ink-950"
                    : state === "active"
                      ? "border-accent bg-ink-950 text-accent shadow-[0_0_0_4px_rgb(159_227_201/0.14)]"
                      : "border-white/15 bg-ink-950 text-white/55"
                }`}
              >
                {state === "done" ? <Check size={15} weight="bold" /> : <StageIcon size={16} weight={state === "active" ? "fill" : "regular"} />}
              </span>
              <div className="min-w-0 pt-0.5 @3xl:pt-0">
                <p className={`text-[14px] leading-snug font-medium transition-colors duration-300 ${state === "pending" ? "text-white/60" : "text-white"}`}>
                  {stage.title}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px]">
                  <span className="text-white/50">{stage.tool}</span>
                  <span
                    className={`rounded-md bg-white/[0.06] px-2 py-0.5 text-white/80 transition-opacity duration-300 ${
                      state === "done" ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {stage.result}
                  </span>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
