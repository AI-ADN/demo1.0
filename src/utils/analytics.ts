export type AnalyticsEvent =
  | "whatsapp_click"
  | "booking_click"
  | "email_click"
  | "contact_click"
  | "form_submitted"
  | "form_failed"
  | "service_viewed"
  | "language_changed"
  | "video_played";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Pushes to the GTM/GA4 data layer when one is installed; no-op otherwise. */
export function track(event: AnalyticsEvent, params: Record<string, string> = {}): void {
  window.dataLayer?.push({ event, ...params });
}
