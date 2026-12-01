# Technical SEO Report & Next.js App Router Blueprint — Bright Tech & Security

**Date:** 2026-12-01  
**Target Stack:** Next.js `^15.3.0` (App Router), React `19.1.0`, TypeScript `5.8.3`  
**Config Reference:** `E:\antigravity\bright-tech-security\next.config.ts` & `src/lib/site-config.ts`

---

## 1. Metadata & Canonical Tags (`src/app/layout.tsx` & Page Routes)

In `src/app/layout.tsx`, define `metadataBase` using `siteConfig.url` so all relative canonicals and Open Graph image paths resolve cleanly:

```ts
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Bright Tech & Security | CCTV Surveillance & Security Solutions in Faridganj, Chandpur",
    template: "%s | Bright Tech & Security",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.tagline,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.tagline,
    description: siteConfig.description,
  },
  robots: {
    index: !siteConfig.url.includes("example.com"),
    follow: !siteConfig.url.includes("example.com"),
  },
};
```

> **Guardrail:** Notice `robots.index` automatically stays `false` while `siteConfig.url` is still the `example.com` placeholder, preventing accidental indexing of staging/unconfigured builds.

Each of the 11 pages must export its own `metadata` with an explicit `alternates: { canonical: "/page-slug" }`.

---

## 2. Dynamic `sitemap.ts` (`src/app/sitemap.ts`)

```ts
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const lastModified = new Date("2026-12-01");

  const routes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/cctv-camera-solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/cctv-installation-services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/ip-camera-solutions", priority: 0.85, changeFrequency: "monthly" },
    { path: "/dvr-and-nvr-systems", priority: 0.85, changeFrequency: "monthly" },
    { path: "/two-way-talk-cameras", priority: 0.85, changeFrequency: "monthly" },
    { path: "/maintenance-and-support", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/our-work", priority: 0.7, changeFrequency: "monthly" },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
```

---

## 3. Dynamic `robots.ts` (`src/app/robots.ts`)

```ts
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const isPlaceholder = siteConfig.url.includes("example.com");

  if (isPlaceholder) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteConfig.url.replace(/\/$/, "")}/sitemap.xml`,
  };
}
```

---

## 4. Structured Data (JSON-LD Schema)

Implement a reusable `<JsonLd data={...} />` component in `src/components/JsonLd.tsx`:

1. **`LocalBusiness` (Site-Wide in `layout.tsx` or Home `/`):**
   - `@type`: `"LocalBusiness"` (or `["LocalBusiness", "ProfessionalService"]`)
   - `name`: `siteConfig.name`
   - `url`: `siteConfig.url`
   - `areaServed`: `[{ "@type": "AdministrativeArea", "name": "Faridganj, Chandpur" }, { "@type": "AdministrativeArea", "name": "Chandpur District" }]`
   - `address`: Populate `PostalAddress` (`addressLocality: "Faridganj"`, `addressRegion: "Chandpur"`, `addressCountry: "BD"`). Only include `streetAddress` once confirmed by client.
   - `telephone`: Include **only** when `siteConfig.contact.phoneConfigured` is `true` (never emit placeholder strings into JSON-LD).
   - `sameAs`: Include `siteConfig.contact.facebookUrl` only if configured.
2. **`Service` Schema (On Each Solution/Service Page):**
   - `/cctv-camera-solutions`, `/ip-camera-solutions`, `/dvr-and-nvr-systems`, `/two-way-talk-cameras`, `/cctv-installation-services`, `/maintenance-and-support`.
   - Set `provider: { "@type": "LocalBusiness", "name": siteConfig.name }`, `serviceType`, and `areaServed`.
3. **`FAQPage` Schema (On `/faq` and Home FAQ section if present):**
   - Include `mainEntity` array of `Question` + `acceptedAnswer` matching the exact visible FAQ text on the page.
4. **`BreadcrumbList` Schema (On All 10 Inner Pages):**
   - Home → Current Page URL & Title.

---

## 5. Core Web Vitals & Performance Optimization

- **LCP (Target ≤ 2.5s on Mobile 4G):**
  - Preload/prioritize only the single above-the-fold hero visual (`priority` on `next/image`).
  - Keep hero copy rendered as Server Component HTML (no client-side animation blocking initial paint).
- **INP (Target ≤ 200ms):**
  - Avoid heavy third-party chat widgets or unoptimized scripts; keep `AnalyticsScripts.tsx` using Next.js `<Script strategy="afterInteractive" />`.
- **CLS (Target ≤ 0.1):**
  - Always specify `width` and `height` (or aspect-ratio container) on images, icons, and map/video embeds.
  - Use `next/font/google` with `display: "swap"` for both English and Bangla fonts.
- **Asset Delivery (`next.config.ts`):**
  - Already configured with `formats: ["image/avif", "image/webp"]` and security headers. Ensure all `public/` images are compressed before commit.
