# QA Test Results — Bright Tech & Security

**Test Date:** 2026-12-01  
**Verification Script:** `scripts/verify-site.ps1`  
**Environment:** Windows, Node `v24.21.0`, Next.js `15.5.29` on `http://127.0.0.1:3099`

---

## 1. Automated Build, Lint & Route Verification

| Check | Result | Observed Output |
|---|---|---|
| `npm run build` | **PASS** | Compiled in `17.9s`; 17/17 static pages generated; 0 TypeScript errors |
| `npm run lint` | **PASS** | Exited with code `0`; 0 ESLint errors or warnings in `src/` |
| `/` (Home) | **PASS** | `HTTP 200` (77,424 bytes), `H1 Present: True`, `JSON-LD Present: True` |
| `/about` | **PASS** | `HTTP 200` (37,323 bytes) |
| `/cctv-camera-solutions` | **PASS** | `HTTP 200` (53,248 bytes) |
| `/ip-camera-solutions` | **PASS** | `HTTP 200` (53,127 bytes) |
| `/dvr-and-nvr-systems` | **PASS** | `HTTP 200` (52,518 bytes) |
| `/two-way-talk-cameras` | **PASS** | `HTTP 200` (52,157 bytes) |
| `/cctv-installation-services` | **PASS** | `HTTP 200` (52,682 bytes) |
| `/maintenance-and-support` | **PASS** | `HTTP 200` (52,783 bytes) |
| `/our-work` | **PASS** | `HTTP 200` (42,756 bytes) |
| `/faq` | **PASS** | `HTTP 200` (42,686 bytes) |
| `/contact` | **PASS** | `HTTP 200` (40,657 bytes) |
| `/sitemap.xml` | **PASS** | `HTTP 200` (2,083 bytes) |
| `/robots.txt` | **PASS** | `HTTP 200` (100 bytes) |
| `POST /api/contact` (invalid) | **PASS** | Rejected with `HTTP 400` |
| `POST /api/contact` (valid) | **PASS** | Accepted with `ok=True`, `deliveryStatus=validated_local_only` |

---

## 2. Integrations & Features Marked `NOT CONFIGURED`

- **Verified Phone & WhatsApp Number:** **NOT CONFIGURED** (using env-var placeholders in `.env.example` and `src/lib/site-config.ts`).
- **Contact Form External Webhook (`CONTACT_WEBHOOK_URL`):** **NOT CONFIGURED** (API validates, sanitizes, and logs locally).
- **GA4 / GTM / Meta Pixel / Meta CAPI:** **NOT CONFIGURED** (awaiting client measurement IDs).
- **Client Installation Photos (`/our-work`):** **NOT CONFIGURED** (documented placeholders active).

---

## 3. Items Marked `NOT TESTED`

- **Cross-Browser Visual Rendering (Chrome, Safari, Firefox, Mobile):** **NOT TESTED** in a live browser UI.
- **Lighthouse Live Score:** **NOT TESTED** in headless Chrome.
- **External Email/Webhook & Live Analytics Firing:** **NOT TESTED** (pending client credentials).
