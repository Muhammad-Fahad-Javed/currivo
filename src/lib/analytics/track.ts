"use client";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEvent =
  | "converter_used"
  | "currency_swapped"
  | "currency_selected"
  | "calculator_used"
  | "result_copied"
  | "article_opened"
  | "tool_opened"
  | "guide_viewed"
  | "search_performed"
  | "cta_clicked";

/**
 * Sends an anonymous, privacy-conscious event to GA4 / dataLayer when
 * NEXT_PUBLIC_ANALYTICS_ID is configured. Never transmits user-entered
 * monetary amounts or personal data.
 */
export function trackEvent(event: AnalyticsEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_ANALYTICS_ID) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}
