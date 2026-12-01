# Visual QA Report — Bright Tech & Security

**Inspection Date:** 2026-12-01  
**Tooling:** Playwright + Google Chrome (`1440x900` Desktop, `768x1024` Tablet, `375x812` Mobile) + `@axe-core/playwright`  
**Script:** [visual-qa.mjs](file:///E:/antigravity/bright-tech-security/scripts/visual-qa.mjs)  
**Raw Output:** [visual-qa-results.json](file:///E:/antigravity/bright-tech-security/reports/visual-qa-results.json)

---

## 1. Executive Summary

All **11 website routes** were visually inspected and tested across **3 viewports** (**33 total route-viewport combinations**).

| Check | Initial Run | Defect Found & Fixed | Final Verified Run | Status |
|---|---|---|---|---|
| **HTTP 200 Across All 11 Routes** | 33 / 33 | — | 33 / 33 | **PASS** |
| **Horizontal Overflow (`scrollWidth > clientWidth`)** | 0 / 33 | — | 0 / 33 | **PASS** |
| **Console Errors** | 1 (404 missing favicon on `/`) | Added `src/app/icon.svg` | **0** | **PASS** |
| **Uncaught Page Errors / Failed Requests** | 0 | — | **0** | **PASS** |
| **`axe-core` WCAG 2.1 AA Violations** | 5 (`color-contrast` on `text-slate-500`) | Upgraded to `text-slate-400` in `Footer.tsx` & `page.tsx` | **0** | **PASS** |
| **Mobile Menu Toggle (`375x812`)** | Pass | — | `true` | **PASS** |
| **Desktop Services Dropdown (`1440x900`)** | Pass | — | `true` | **PASS** |
| **Contact Form Error & Success States** | Pass | — | `true` | **PASS** |

---

## 2. Visual & Screenshot Coverage

Screenshots were captured under `reports/screenshots/` for `/`, `/cctv-camera-solutions`, `/our-work`, `/faq`, and `/contact` at Desktop, Tablet, and Mobile viewports:
- [home-desktop.png](file:///E:/antigravity/bright-tech-security/reports/screenshots/home-desktop.png)
- [home-mobile.png](file:///E:/antigravity/bright-tech-security/reports/screenshots/home-mobile.png)
- [contact-desktop.png](file:///E:/antigravity/bright-tech-security/reports/screenshots/contact-desktop.png)

### Verified Visual Observations
- **Typography:** `Plus Jakarta Sans` + `Hind Siliguri` loaded cleanly (`document.fonts.ready` verified) for both English and Bangla copy.
- **Navigation & Footer:** Sticky header, Services dropdown, mobile drawer, and 4-column footer render cleanly without wrapping or clipping.
- **Forms & CTAs:** WhatsApp, Call, and Site Assessment CTAs are clearly visible above the fold; `/contact` form displays accessible `role="alert"` validation errors and `role="status"` confirmation.
- **Media / Placeholders:** `/our-work` displays clearly labelled `[Client Installation Photo Placeholder]` cards with zero fake stock photos.
