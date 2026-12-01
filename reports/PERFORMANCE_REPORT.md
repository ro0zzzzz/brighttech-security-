# Performance Report — Bright Tech & Security

**Audit Date:** 2026-12-01  
**Target:** `E:\antigravity\bright-tech-security`  
**Build Tool:** Next.js `15.5.29` (`npm run build`)

---

## 1. Verified Production Build Metrics

Observed directly from `npm run build` output:

- **Shared First Load JS:** `103 kB`
- **Home (`/`):** `2.73 kB` route JS (`110 kB` First Load JS) — Static (`○`)
- **Service Pages (`/cctv-camera-solutions`, `/ip-camera-solutions`, `/dvr-and-nvr-systems`, `/two-way-talk-cameras`, `/cctv-installation-services`, `/maintenance-and-support`):** `2.73 kB` each (`110 kB` First Load JS) — Static (`○`)
- **About / Our Work / FAQ:** `2.71 kB` each (`110 kB` First Load JS) — Static (`○`)
- **Contact (`/contact`):** `4.35 kB` (`107 kB` First Load JS) — Dynamic (`ƒ`, due to `searchParams` pre-fill)
- **API Route (`/api/contact`):** `131 B` (`103 kB`) — Dynamic (`ƒ`)

---

## 2. Core Web Vitals Optimizations Implemented

- **Font Loading:** `next/font/google` (`Plus_Jakarta_Sans` and `Hind_Siliguri`) with `display: "swap"` prevents FOIT and minimizes CLS.
- **Zero Heavy Media Overhead:** Hero and service architecture visuals use lightweight HTML/CSS & inline vector icons instead of unoptimized multi-megabyte stock PNGs.
- **Image Pipeline Ready:** `next.config.ts` enables `formats: ["image/avif", "image/webp"]` for future verified client installation photos.
- **Conditional Analytics:** `AnalyticsScripts.tsx` uses `strategy="afterInteractive"` and injects zero third-party scripts when IDs are unconfigured.

---

## 3. Transparent Limitations

- **NOT TESTED:** Live Chrome Lighthouse Performance / LCP / INP / CLS scores on a deployed URL or headless browser were not run in this CLI session.
