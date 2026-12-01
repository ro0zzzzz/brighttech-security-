# Security Audit Report — Bright Tech & Security

**Audit Date:** 2026-12-01  
**Target:** `E:\antigravity\bright-tech-security`  
**Methodology:** `npm audit --omit=dev`, source-code secret scan, HTTP security header verification, and `/api/contact` input validation/sanitization review.

---

## 1. Dependency Audit (`npm audit --omit=dev`)

- **Command Executed:** `npm audit --omit=dev`
- **Observed Result:** 2 vulnerabilities reported in `next` (`9.3.4-canary.0 - 16.3.0-preview.10`) via transitive `postcss <=8.5.22` (1 moderate, 1 high — `GHSA-qx2v-qp2m-jg93`, `GHSA-6g55-p6wh-862q`, `GHSA-fxqj-rqcc-2cmp`, `GHSA-r28c-9q8g-f849`).
- **Remediation Note:** `npm audit fix --force` would upgrade to `next@16.4.6` (major breaking change). Because `Bright Tech & Security` does not accept user-supplied CSS or run untrusted PostCSS transforms at runtime, risk is low in production; schedule Next.js 16 upgrade in a planned maintenance window.

---

## 2. Secret Scanning

- Inspected `src/`, `next.config.ts`, `.env.example`.
- **Result:** PASS — Zero hardcoded API keys, tokens, passwords, or private credentials found.
- Server-only secrets (`META_CAPI_ACCESS_TOKEN`, `CONTACT_WEBHOOK_URL`) are separated from `NEXT_PUBLIC_*` variables.
- `.env.local` is excluded from deployment examples; `.env.example` contains only empty/placeholder values.

---

## 3. HTTP Security Headers (Verified Live on `127.0.0.1:3099`)

Configured in `next.config.ts` (`poweredByHeader: false` + `headers()`):
- `X-Frame-Options: DENY` — **PASS** (observed in live HTTP response)
- `X-Content-Type-Options: nosniff` — **PASS** (observed in live HTTP response)
- `Referrer-Policy: strict-origin-when-cross-origin` — **PASS** (observed in live HTTP response)
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` — **PASS** (observed in live HTTP response)

---

## 4. Input Validation & Sanitization (`src/app/api/contact/route.ts`)

- **HTML/Angle-Bracket Stripping:** `sanitizeText()` strips `<` and `>`, normalizes whitespace, and enforces strict character limits (`name <= 100`, `phone <= 20`, `area <= 100`, `message <= 1200`).
- **Honeypot Anti-Bot Check:** Hidden `website` field silently absorbs automated bot submissions.
- **Phone Regex Validation:** Enforces `/^[+\d\s-]{8,18}$/` server-side and client-side.
- **Live Verification:**
  - Invalid payload (`name: "A"`, `phone: "123"`, `message: "short"`) → **HTTP 400**
  - Valid payload → **HTTP 200** (`ok: true`, `deliveryStatus: "validated_local_only"`)

---

## 5. Authentication & External Integrations

- **Authentication:** Not applicable (public lead-generation website with no user accounts or admin login).
- **External Webhook / Email / CAPI:** **NOT CONFIGURED** (awaiting client `CONTACT_WEBHOOK_URL` and `META_CAPI_ACCESS_TOKEN`).
