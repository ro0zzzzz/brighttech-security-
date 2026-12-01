# SEO Audit & Baseline Requirements — Bright Tech & Security

**Audit Date:** 2026-12-01  
**Target Business:** Bright Tech & Security (`ব্রাইট টেক অ্যান্ড সিকিউরিটি`)  
**Location:** Faridganj, Chandpur, Bangladesh  
**Framework:** Next.js `^15.3.0` (App Router), React `19.1.0`, Tailwind CSS `4.1.0`, TypeScript `5.8.3`  
**Audit Scope:** Baseline pre-launch technical, on-page, and local SEO audit of `E:\antigravity\bright-tech-security\` and competitive SERP landscape.

---

## 1. Executive Summary

A codebase inspection of `E:\antigravity\bright-tech-security\` on `2026-12-01` confirms that the foundational project configuration (`package.json`, `next.config.ts`, `src/lib/site-config.ts`, shared layout components in `src/components/`, and `src/data/services.ts`) is in place, while `src/app/` currently contains only `globals.css`. None of the 11 planned App Router pages, `layout.tsx`, `sitemap.ts`, `robots.ts`, or structured data (JSON-LD) modules have been built yet.

From a search landscape perspective (verified via `search_web` on `2026-12-01`), **no dedicated, SEO-optimized local CCTV surveillance provider website dominates Faridganj, Chandpur SERPs** in either English or Bangla. Current search results are occupied by Dhaka-based e-commerce retailers shipping via courier, national system integrators, and local news articles mentioning CCTV footage. This creates a high-opportunity local SEO gap if the site launches with clean technical architecture, bilingual (English + Bangla) relevance, and verified Google Business Profile (GBP) signals.

---

## 2. Current Codebase Findings (Observed 2026-12-01)

| Area | Current State | Status | Priority |
| :--- | :--- | :--- | :--- |
| **App Router Pages (11 Routes)** | `src/app/` only has `globals.css`. No `layout.tsx` or `page.tsx` routes exist yet. | Missing (Pre-build) | **P0 — Critical** |
| **Root Metadata & Canonicals** | No `metadata` or `metadataBase` configured in `src/app/layout.tsx`. | Missing | **P0 — Critical** |
| **`sitemap.ts` & `robots.ts`** | Neither `src/app/sitemap.ts` nor `src/app/robots.ts` exists. | Missing | **P0 — Critical** |
| **Structured Data (JSON-LD)** | No `LocalBusiness`, `Service`, `FAQPage`, or `BreadcrumbList` schema implemented. | Missing | **P0 — Critical** |
| **Image Optimization Config** | `next.config.ts` enables `formats: ["image/avif", "image/webp"]` and disables `poweredByHeader`. | Configured | **Good** |
| **Security Headers** | `next.config.ts` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. | Configured | **Good** |
| **NAP & Config Hygiene** | `src/lib/site-config.ts` uses env vars with explicit pending placeholders (`[Phone Pending Client Confirmation]`, `example.com` fallback). | Needs Production Env Vars | **P0 — Before Launch** |
| **Analytics & Tracking** | `AnalyticsScripts.tsx` and `analytics.ts` exist, gated by `NEXT_PUBLIC_GA4_MEASUREMENT_ID` / `GTM` / `Meta Pixel`. | Ready for Env Vars | **P1 — High** |

---

## 3. Critical Pre-Launch Blockers & Guardrails

1. **Placeholder Domain & Contact Guardrail:**
   - `siteConfig.url` defaults to `https://brighttechsecurity.example.com` and `siteConfig.contact.email` defaults to `info@brighttechsecurity.example.com`.
   - **Action:** Do NOT index or submit to Google Search Console until `NEXT_PUBLIC_SITE_URL` is set to the live production domain and real phone/address/WhatsApp details are confirmed by the client.
2. **Robots Indexing Safety:**
   - Staging/preview deployments (if any) must return `X-Robots-Tag: noindex, nofollow` or block crawling via `robots.ts` when `NEXT_PUBLIC_SITE_URL` is not the production domain.
3. **No Fabricated Locations or Claims:**
   - Never publish fake street addresses, fake reviews, fake star ratings in `AggregateRating` schema, or unverified service guarantees.

---

## 4. Technical SEO Baseline Requirements (For New Build)

- **Metadata API (`layout.tsx` & per-page `page.tsx`):**
  - Set `metadataBase: new URL(siteConfig.url)` in `src/app/layout.tsx`.
  - Unique `title` (50–60 chars) and `description` (140–155 chars) on all 11 routes.
  - Explicit `alternates: { canonical: "/route-path" }` on every page.
  - Complete Open Graph (`og:title`, `og:description`, `og:url`, `og:siteName`, `og:locale: "en_BD"`, `og:type: "website"`, `og:image`) and Twitter Card tags.
- **Crawlability (`robots.ts` & `sitemap.ts`):**
  - `src/app/robots.ts` allowing `/` and pointing to `${siteConfig.url}/sitemap.xml`.
  - `src/app/sitemap.ts` listing all 11 canonical URLs with appropriate `changeFrequency` and `priority`.
- **Semantic HTML & Accessibility:**
  - Single `<h1>` per page matching primary search intent; logical `<h2>` → `<h3>` hierarchy.
  - Breadcrumb navigation on all inner pages (`/about`, service pages, `/our-work`, `/faq`, `/contact`).
- **Core Web Vitals (Mobile-First for Bangladesh 3G/4G Networks):**
  - Use `next/font/google` (e.g., `Inter` / `Plus_Jakarta_Sans` + `Hind_Siliguri` or `Noto_Sans_Bengali` for Bangla) with `display: "swap"`.
  - Use `next/image` with explicit `width`/`height` or `fill` + `sizes` to prevent CLS (`< 0.1`).
  - Prioritize LCP hero image with `priority` (no lazy loading above the fold).
  - Keep client-side JS minimal (Server Components by default; `"use client"` only for interactive forms, mobile menu, FAQ accordion, and filters).

---

## 5. On-Page & Content Baseline Requirements

- **Bilingual Relevance Without Keyword Stuffing:**
  - Primary UI and URLs in clean English (`/cctv-camera-solutions`, `/ip-camera-solutions`, etc.), supported by natural Bangla headings/subheadings, FAQ answers, and local service descriptions (`ফরিদগঞ্জ`, `চাঁদপুর`, `সিসিটিভি ক্যামেরা`, `আইপি ক্যামেরা`, `ইনস্টলেশন সার্ভিস`).
- **Internal Linking Hub-and-Spoke Model:**
  - Home (`/`) links to all 6 core service/product pages + `/our-work` + `/faq` + `/contact`.
  - Each service page cross-links to 2–3 complementary services (e.g., `/cctv-camera-solutions` ↔ `/dvr-and-nvr-systems` ↔ `/cctv-installation-services`) and includes a clear CTA to `/contact`.
- **E-E-A-T & Local Trust Signals:**
  - Showcase real installation photos (once provided by client) on `/our-work` with descriptive alt text mentioning Faridganj/Chandpur property types (home, shop, office, school, warehouse).
  - Clearly explain warranty terms, genuine brand sourcing (Hikvision, Dahua, Imou, EZVIZ, TP-Link Tapo — only brands actually supplied), and post-installation support on `/maintenance-and-support`.

---

## 6. Measurement & Post-Launch Verification Plan

Once deployed to production:
1. Verify domain ownership in **Google Search Console (GSC)** and submit `/sitemap.xml`.
2. Verify **GA4** (`NEXT_PUBLIC_GA4_MEASUREMENT_ID`) conversion events: phone click, WhatsApp click, quote form submission.
3. Validate JSON-LD schema via **Google Rich Results Test** and **Schema.org Validator**.
4. Run **PageSpeed Insights / Lighthouse** on mobile for `/`, `/cctv-installation-services`, and `/contact` (Target: Performance ≥ 90, SEO = 100, Accessibility ≥ 95).
5. Track actual impressions, clicks, and queries in GSC (since numerical search volume and ranking positions are **Not available without paid keyword tool / GSC**).
