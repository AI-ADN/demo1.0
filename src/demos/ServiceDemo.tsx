import { SoftwareDemo, SOFTWARE_TIMELINE } from "./SoftwareDemo";
import type { ComponentType } from "react";
import type { ServiceId } from "../i18n/content";
import { useLanguage } from "../i18n/LanguageContext";
import { DemoScreen } from "./DemoScreen";
import { WEB_TIMELINE, WebDemo } from "./WebDemo";
import { FLOW_TIMELINE, FlowDemo } from "./FlowDemo";
import { ECOMMERCE_TIMELINE, EcommerceDemo } from "./EcommerceDemo";
import { AI_TIMELINE, AiDemo } from "./AiDemo";

const DEMOS: Record<ServiceId, { Component: ComponentType<{ step: number }>; timeline: readonly number[] }> = {
  software: { Component: SoftwareDemo, timeline: SOFTWARE_TIMELINE },
  web: { Component: WebDemo, timeline: WEB_TIMELINE },
  integrations: { Component: FlowDemo, timeline: FLOW_TIMELINE },
  ecommerce: { Component: EcommerceDemo, timeline: ECOMMERCE_TIMELINE },
  ai: { Component: AiDemo, timeline: AI_TIMELINE },
};

const COPY_KEY = { web: "web", integrations: "flow", ecommerce: "ecommerce", ai: "ai", software: "software" } as const;

export function ServiceDemo({ id, className }: { id: ServiceId; className?: string }) {
  const { t } = useLanguage();
  const { Component, timeline } = DEMOS[id];
  const copy = t.demo[COPY_KEY[id]];

  return (
    <DemoScreen label={copy.label} description={copy.description} timeline={timeline} className={className}>
      {(step) => <Component step={step} />}
    </DemoScreen>
  );
}
