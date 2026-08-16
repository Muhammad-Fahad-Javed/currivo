"use client";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export type AnalyticsEvent =
  | "converter_used"
  | "currency_swapped"
  | "currency_selected"
  | "tool_opened"
  | "guide_viewed";

/**
 * Sends an anonymous, non-identifying usage event if analytics is
 * configured for this deployment. No-ops entirely otherwise, and never
 * includes the specific amounts a user entered.
 */
export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  if (!process.env.NEXT_PUBLIC_ANALYTICS_ID) return;
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
