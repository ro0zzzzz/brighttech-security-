# Contact Form Production Readiness Report — Bright Tech & Security

**Audit Date:** 2026-12-01  
**API Route:** `src/app/api/contact/route.ts`

---

## 1. Component Readiness Matrix

| Control / Integration | Implementation | Status |
|---|---|---|
| **Server-Side Validation** | `name >= 2`, phone `/^[+\d\s-]{8,18}$/`, `message >= 10` | **PASS** |
| **Input Sanitization** | Strips `<` and `>`, normalizes whitespace, enforces field length caps | **PASS** |
| **Spam Protection** | Hidden `website` honeypot field + per-IP rate limiting (5 req / 10 min) | **PASS** (Single-instance) |
| **Resend Email Delivery** | `deliverViaResend()` using `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_RECIPIENT_EMAIL` | **NOT CONFIGURED** (Code ready; awaiting API key) |
| **Webhook Delivery** | `deliverViaWebhook()` using `CONTACT_WEBHOOK_URL` | **PASS** (Verified locally on mock receiver; prod URL **NOT CONFIGURED**) |
| **Error Handling** | Graceful `try/catch` fallback returning `delivery_failed_fallback_logged` without crashing user UX | **PASS** |
| **Privacy-Conscious Logging** | Logs only `area`, `service`, `deliveryStatus`, `receivedAt` (never raw name/phone/message PII) | **PASS** |

---

## 2. Rate Limiting Architecture Note (Important for Serverless Hosting)

- **Current Implementation:** `ipRequests` uses an in-memory `Map<string, { count, resetAt }>` inside `src/app/api/contact/route.ts`.
- **Limitation:** On multi-instance or serverless platforms (such as **Vercel Serverless Functions**), in-memory maps reset on cold starts and are not shared across concurrent instances.
- **Production Recommendation:** Before running high-volume Meta Ads traffic, replace the in-memory `Map` with **Upstash Redis (`@upstash/ratelimit`)** or **Vercel KV** (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) for distributed, persistent rate limiting.

---

## 3. Real Email Delivery Status

- Live Resend email delivery to an external inbox was **NOT TESTED** because no authorized `RESEND_API_KEY` or client recipient email has been provided.
- Webhook delivery was verified end-to-end against a safe local mock HTTP receiver (`http://127.0.0.1:3098/webhook`).
