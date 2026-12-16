import { Check, type Icon } from "@phosphor-icons/react";

export type StageState = "pending" | "active" | "done";

export function StageMarker({ state, icon: StageIcon }: { state: StageState; icon: Icon }) {
  return (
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
  );
}

export function StageTitle({ state, title }: { state: StageState; title: string }) {
  return (
    <p className={`text-[14px] leading-snug font-medium transition-colors duration-300 ${state === "pending" ? "text-white/60" : "text-white"}`}>
      {title}
    </p>
  );
}
