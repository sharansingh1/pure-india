"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type TrackEvent =
  | "click_order_direct"
  | "click_order_doordash"
  | "click_order_ubereats"
  | "click_order_grubhub"
  | "click_call"
  | "click_directions"
  | "submit_event_inquiry"
  | "submit_catering"
  | "submit_reservation"
  | "newsletter_signup";

export function track(event: TrackEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", event, params);
  }
}
