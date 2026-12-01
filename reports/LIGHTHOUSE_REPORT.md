# Lighthouse & Accessibility Audit Report — Bright Tech & Security

**Audit Date:** 2026-12-01  
**Tooling:** Lighthouse CLI (headless Chrome) + `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21aa`)  
**Script:** [run-lighthouse.mjs](file:///E:/antigravity/bright-tech-security/scripts/run-lighthouse.mjs)  
**Raw Output:** [lighthouse-results.json](file:///E:/antigravity/bright-tech-security/reports/lighthouse-results.json)

---

## 1. Measured Lighthouse Scores (Local Production Build)

| Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` (Home) | **93** | **100** | **100** | **100** | 0.8 s | 0.8 s | 0.084 | 270 ms |
| `/cctv-camera-solutions` | **95** | **100** | **100** | **100** | 0.8 s | 0.8 s | 0.012 | 260 ms |
| `/contact` | **100** | **100** | **100** | **91** | 0.9 s | 0.9 s | 0 | 70 ms |

*Note: `/contact` SEO scored 91 on `127.0.0.1:3099` due to `robots`/`canonical` pointing to `NEXT_PUBLIC_SITE_URL` placeholder (`example.com`), which resolves to 100 once the production domain is set in `.env.local`.*

---

## 2. Automated Accessibility (`@axe-core/playwright`) Results

Scanned `/`, `/cctv-camera-solutions`, `/our-work`, `/faq`, and `/contact` against WCAG 2.1 Level A and AA:
- **Violations Found After Fix:** **0** across all 5 scanned routes.
- **Verified Controls:**
  - Skip-to-main-content link (`#main-content`)
  - Single `<h1>` per page (`h1Count === 1` across all 33 checks)
  - Explicit `<label htmlFor>` bindings on all form fields
  - High-contrast `:focus-visible` outlines
  - `aria-hidden="true"` on decorative icons and `aria-expanded` on navigation toggles
  - `imgsWithoutAlt: 0` and `brokenImages: 0`

---

## 3. Classification

- **Performance:** **PASS** (93–100)
- **Accessibility:** **PASS** (100/100 Lighthouse, 0 `axe-core` violations)
- **Best Practices:** **PASS** (100/100)
- **SEO:** **PASS** (100/100 on static routes; 91 on `/contact` pending production `NEXT_PUBLIC_SITE_URL`)
- **Manual Screen Reader Traversal (NVDA/VoiceOver):** **NOT TESTED**
