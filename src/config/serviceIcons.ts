import { Code, AppWindow, ChatCircle, Handbag, Plug, type Icon } from "@phosphor-icons/react";
import type { ServiceId } from "../i18n/content";

export const SERVICE_ICONS: Record<ServiceId, Icon> = {
  web: AppWindow,
  integrations: Plug,
  ecommerce: Handbag,
  software: Code,
  ai: ChatCircle,
};

export const serviceAnchor = (id: ServiceId) => `servicio-${id}`;
