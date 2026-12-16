import { ChatsCircle, Lightbulb, ChartLineUp, Package } from "@phosphor-icons/react";
import { StageMarker, StageTitle, type StageState } from "./TimelineStage";
import { useLanguage } from "../i18n/LanguageContext";

const icons = [ChatsCircle, Lightbulb, ChartLineUp, Package];
const duration = 2100;
export const SOFTWARE_TIMELINE = [duration, duration, duration, 1150, 0];

export function SoftwareDemo({ step }: { step: number }) {
  const { t } = useLanguage();
  return (
    <div className="relative w-full min-h-[290px] @container">
      <div className="absolute inset-x-[16%] top-1/2 h-px bg-white/12">
        {t.demo.software.stages.map((stage, index) => {
          const reached = index <= step;
          const StageIcon = icons[index];
          const state: StageState = index < step ? "done" : reached ? "active" : "pending";
          const above = index % 2 === 0;
          return (
            <div key={index} className="absolute top-0 h-full w-1/3" style={{ left: `${index * 100 / 3}%` }}>
              {index < 3 && (
                <div
                  className={`h-full origin-left bg-accent ${index === step ? "software-progress" : ""}`}
                  style={{ transform: index < step ? "scaleX(1)" : "scaleX(0)", animationDuration: duration + "ms" }}
                />
              )}
              <div className="absolute top-1/2 left-0 z-10 -translate-1/2">
                <StageMarker state={state} icon={StageIcon} />
              </div>
              <div className={`absolute left-0 flex w-[40cqw] -translate-x-1/2 items-center gap-3 text-center text-balance motion-safe:transition-all motion-safe:duration-500 ${above ? "bottom-6 flex-col" : "top-6 flex-col-reverse"} ${reached ? "opacity-100" : "translate-y-1 opacity-0"}`}>
                <StageTitle state={state} title={stage} />
                <span className="h-7 w-px bg-accent/50" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
