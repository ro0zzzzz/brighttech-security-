"use client";

import { siteConfig } from "@/lib/site-config";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export type TrackingEventName =
  | "whatsapp_click"
  | "phone_click"
  | "lead_form_submit"
  | "service_inquiry_click";

export function trackEvent(
  eventName: TrackingEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    business_name: siteConfig.name,
    location: `${siteConfig.location.upazila}, ${siteConfig.location.district}`,
    timestamp: new Date().toISOString(),
    ...params,
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === "function" && siteConfig.tracking.ga4Id) {
    window.gtag("event", eventName, params);
  }

  if (typeof window.fbq === "function" && siteConfig.tracking.metaPixelId) {
    const metaEvent =
      eventName === "lead_form_submit"
        ? "Lead"
        : eventName === "whatsapp_click" || eventName === "phone_click"
          ? "Contact"
          : "ViewContent";
    window.fbq("track", metaEvent, params);
  }
}
