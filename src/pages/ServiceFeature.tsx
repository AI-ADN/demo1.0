import type { ReactNode } from "react";
import {
  ArrowRight,
  CaretRight,
  ChatText,
  Check,
  CreditCard,
  Gear,
  Headset,
  House,
  ShoppingBag,
  Signpost,
  SquaresFour,
  Tag,
  type Icon,
} from "@phosphor-icons/react";
import type { FeatureContent } from "../i18n/servicePages";

function FeatureHeader({ tag, title, intro, id }: { tag: string; title: string; intro: string; id: string }) {
  return (
    <div>
      <span className="inline-flex rounded-full border border-white/15 px-3 py-1 text-[12px] font-medium text-white/75">{tag}</span>
      <h2 id={id} className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white">
        {title}
      </h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-white/70 sm:text-[17px]">{intro}</p>
    </div>
  );
}

/** Miniature of each landing section, so the list reads as one page from top to bottom. */
function SectionSketch({ index }: { index: number }) {
  const line = "block h-1.5 rounded-full bg-white/25";
  const sketches: ReactNode[] = [
    <>
      <span className={`${line} w-4/5 bg-white/60`} />
      <span className={`${line} mt-1.5 w-3/5`} />
      <span className="mt-2 block h-2.5 w-8 rounded-full bg-accent/80" />
    </>,
    <span className="grid grid-cols-3 gap-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="aspect-square rounded-[3px] bg-white/20" />
      ))}
    </span>,
    <span className="flex items-center justify-between px-1">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2 rounded-full border border-white/50" />
      ))}
    </span>,
    <>
      {[0, 1, 2].map((i) => (
        <span key={i} className="mt-1 flex items-center justify-between first:mt-0">
          <span className={`${line} w-3/4`} />
          <span className="text-[8px] leading-none text-white/50">+</span>
        </span>
      ))}
    </>,
    <>
      <span className="block h-2 rounded-[3px] border border-white/30" />
      <span className="mt-1 block h-2 rounded-[3px] border border-white/30" />
      <span className="mt-1.5 block h-2 w-8 rounded-full bg-white/60" />
    </>,
  ];
  return (
    <span aria-hidden="true" className="flex min-h-14 flex-col justify-center rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-2">
      {sketches[index]}
    </span>
  );
}

const JOURNEY_ICONS: Icon[] = [House, SquaresFour, Tag, ShoppingBag, CreditCard];
const RULE_ICONS: Icon[] = [ChatText, Signpost, Headset];

export function ServiceFeature({ feature, tag }: { feature: FeatureContent; tag: string }) {
  const headingId = "feature-title";

  if (feature.kind === "anatomy") {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <FeatureHeader tag={tag} title={feature.title} intro={feature.intro} id={headingId} />
        <ol className="grid gap-2">
          {feature.items.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[5.5rem_1fr] items-center gap-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
              <SectionSketch index={index} />
              <div>
                <h3 className="text-[17px] font-medium text-white">{item.title}</h3>
                <p className="mt-0.5 text-[15px] leading-snug text-white/65">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (feature.kind === "beforeAfter") {
    return (
      <>
        <FeatureHeader tag={tag} title={feature.title} intro={feature.intro} id={headingId} />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border border-dashed border-white/15 p-6 sm:p-8">
            <h3 className="text-lg font-medium text-white/80">{feature.before.title}</h3>
            <ol className="mt-5 space-y-4">
              {feature.before.items.map((item, index) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/65">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-white/20 text-[12px] tabular-nums text-white/60">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-accent/35 bg-accent/[0.04] p-6 sm:p-8">
            <h3 className="text-lg font-medium text-white">{feature.after.title}</h3>
            <ol className="mt-5 space-y-4">
              {feature.after.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/90">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-ink-950">
                    <Check size={12} weight="bold" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </>
    );
  }

  if (feature.kind === "journey") {
    return (
      <>
        <FeatureHeader tag={tag} title={feature.title} intro={feature.intro} id={headingId} />
        <ol className="mt-10 grid gap-3 md:grid-cols-5 md:gap-0">
          {feature.items.map((item, index) => {
            const StepIcon = JOURNEY_ICONS[index];
            const isLast = index === feature.items.length - 1;
            return (
              <li key={item.title} className="relative flex gap-4 md:flex-col md:gap-0 md:pr-6">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white">
                  <StepIcon size={19} weight="light" aria-hidden="true" />
                </span>
                {!isLast && (
                  <CaretRight
                    size={14}
                    aria-hidden="true"
                    className="absolute top-[15px] right-2 hidden text-white/35 md:block"
                  />
                )}
                <div className="md:mt-4">
                  <h3 className="text-[17px] font-medium text-white">{item.title}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-white/65">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 flex items-center gap-3 rounded-2xl border border-dashed border-white/15 px-5 py-4 text-[15px] text-white/75">
          <Gear size={18} className="shrink-0 text-accent" aria-hidden="true" />
          {feature.backOffice}
        </p>
      </>
    );
  }

  return (
    <>
      <FeatureHeader tag={tag} title={feature.title} intro={feature.intro} id={headingId} />
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {feature.items.map((item, index) => {
          const RuleIcon = RULE_ICONS[index];
          const handoff = index === feature.items.length - 1;
          return (
            <li
              key={item.title}
              className={`relative rounded-3xl border p-6 ${handoff ? "border-accent/40 bg-accent/[0.05]" : "border-white/10 bg-white/[0.03]"}`}
            >
              <span
                className={`flex size-11 items-center justify-center rounded-full ${handoff ? "bg-accent text-ink-950" : "border border-white/15 text-white"}`}
              >
                <RuleIcon size={19} weight={handoff ? "bold" : "light"} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-medium text-white">{item.title}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-white/70">{item.text}</p>
              {!handoff && (
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="absolute top-1/2 -right-[14px] z-10 hidden -translate-y-1/2 rounded-full bg-ink-950 text-white/45 md:block"
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-6 text-[15px] text-white/65">{feature.note}</p>
    </>
  );
}
