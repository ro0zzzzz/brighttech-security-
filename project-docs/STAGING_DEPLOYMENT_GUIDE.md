# Staging Deployment Guide — Bright Tech & Security

**Prepared:** 2026-12-01  
**Framework:** Next.js `15.5.29` (App Router, TypeScript, Tailwind CSS v4)  
**Staging Deployment Status:** **NOT CONFIGURED / NOT TESTED** (No hosting credentials or remote repository access provided; production DNS untouched)

---

## 1. Recommended Hosting Architecture

- **Primary Recommendation: Vercel**
  - Native support for Next.js 15 App Router, `sitemap.ts`, `robots.ts`, `next/image` AVIF/WebP optimization, and `/api/contact` serverless route.
  - Automatic HTTPS (TLS 1.3), immutable preview/staging URLs per commit, and instant one-click rollback.
- **Alternative: Self-Hosted VPS (Ubuntu + Node.js 22+ + PM2 + Nginx + Certbot)**
  - Run `npm run build && npm run start` behind Nginx reverse proxy with Let's Encrypt HTTPS.

---

## 2. Environment Variables (Staging & Production)

Copy `.env.example` to `.env.local` (or configure in Vercel Project Settings → Environment Variables):

- **Required Client Identity:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_BUSINESS_ADDRESS`, `NEXT_PUBLIC_BUSINESS_HOURS`, `NEXT_PUBLIC_GOOGLE_MAPS_URL`, `NEXT_PUBLIC_FACEBOOK_PAGE_URL`, `NEXT_PUBLIC_BRAND_LOGO_PATH`.
- **Contact Delivery (Choose Resend and/or Webhook):** `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_RECIPIENT_EMAIL`, `CONTACT_WEBHOOK_URL` (server-side only).
- **Analytics (Keep empty until client IDs are confirmed):** `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_CONTAINER_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`.

---

## 3. HTTPS & Domain Configuration

1. Enforce HTTPS-only (`https://`) with automatic HTTP → HTTPS redirect (default on Vercel; configure `301` redirect + Certbot on Nginx).
2. Set `NEXT_PUBLIC_SITE_URL` to the exact canonical origin (e.g., `https://brighttechsecurity.com`) so `canonical` tags, `sitemap.xml`, and `robots.txt` resolve to the live domain.
3. Keep `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy` active in `next.config.ts`.

---

## 4. Staging Deployment & Rollback Steps

### Deploy to Staging (Vercel)
1. Push repository to a private GitHub repository.
2. Import project in Vercel and set staging environment variables (use test Resend/Webhook destination).
3. Deploy Preview/Staging URL and verify all 11 routes, `/sitemap.xml`, `/robots.txt`, and `/api/contact`.

### Rollback Procedure
- **Vercel:** Open Vercel Dashboard → Deployments → select previous healthy deployment → click **Promote to Production** (instantaneous, zero rebuild).
- **Self-Hosted VPS:** `git checkout <previous-tag> && npm ci && npm run build && pm2 restart bright-tech-security`.
