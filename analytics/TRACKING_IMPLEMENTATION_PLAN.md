# Analytics & Conversion Tracking Implementation Plan — Bright Tech & Security

**Prepared:** 2026-12-01  
**Status:** Code Hooks Implemented / External Credentials **NOT CONFIGURED** (awaiting client GA4, GTM, and Meta Pixel IDs)

---

## 1. Architecture Overview

Bright Tech & Security uses a privacy-safe, environment-variable-driven measurement architecture implemented in:
- `src/components/AnalyticsScripts.tsx` — Conditionally loads GTM, GA4, and Meta Pixel only when `NEXT_PUBLIC_GTM_CONTAINER_ID`, `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, or `NEXT_PUBLIC_META_PIXEL_ID` are set.
- `src/lib/analytics.ts` — Pushes standardized events to `window.dataLayer`, `window.gtag()`, and `window.fbq()`.

When credentials are blank (as in the current pre-launch state), no third-party tracking scripts are injected and no production events are transmitted.

---

## 2. Conversion Funnel

1. **Discovery / Landing (`PageView`)**: User arrives from Google Search (Faridganj/Chandpur local queries), Facebook Ads, or direct link.
2. **Service Exploration (`service_inquiry_click`)**: User clicks a service CTA to enter `/contact?service=...`.
3. **High-Intent Micro-Conversions**:
   - `whatsapp_click`: User clicks any WhatsApp CTA (Header, Hero, CTA Banner, Footer, Contact Page).
   - `phone_click`: User clicks a Call / Phone CTA.
4. **Primary Macro-Conversion (`lead_form_submit`)**: User passes client & server validation on `/contact` (`POST /api/contact`).
5. **Offline Qualification (Client CRM / WhatsApp Log)**: Site survey scheduled → Quote sent → Installation completed.

---

## 3. Lead Source Attribution

- Capture standard UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) on landing pages via GA4 / GTM.
- Standardize Facebook / Meta Ad links with `?utm_source=facebook&utm_medium=paid_social&utm_campaign=<campaign_name>`.
- WhatsApp pre-filled messages include service context (e.g., `IP Camera Solutions`, `Two-Way Talk Cameras`) so the team can attribute inquiries even in WhatsApp chats.

---

## 4. Pre-Launch Activation Checklist

1. Create GA4 Property for Bright Tech & Security and copy `G-XXXXXXXXXX` into `NEXT_PUBLIC_GA4_MEASUREMENT_ID`.
2. Create GTM Web Container and copy `GTM-XXXXXXX` into `NEXT_PUBLIC_GTM_CONTAINER_ID`.
3. Create Meta Pixel in Meta Business Suite and copy Pixel ID into `NEXT_PUBLIC_META_PIXEL_ID`.
4. Generate Meta Conversions API (CAPI) system user token and store in `META_CAPI_ACCESS_TOKEN` (server-side only—never `NEXT_PUBLIC_`).
5. Verify events in GA4 DebugView and Meta Events Manager Test Events before launching paid campaigns.
