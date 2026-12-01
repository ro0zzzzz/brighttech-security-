# Bright Tech & Security — Complete Digital Transformation & Customer Acquisition System

**Location:** Faridganj, Chandpur, Bangladesh  
**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Lucide Icons  
**Primary Language:** Bangla & English (Bilingual)

---

## Project Structure

```text
bright-tech-security/
├── src/
│   ├── app/                  # 11 App Router pages + /api/contact + sitemap.ts + robots.ts
│   ├── components/           # Header, Footer, CTABanner, ContactForm, ServicePageTemplate, AnalyticsScripts
│   ├── data/                 # Structured service catalog & FAQs
│   └── lib/                  # Centralized env-driven site-config.ts & analytics.ts
├── project-docs/             # Agent team report, business research, competitor analysis, personas, SWOT, positioning
├── seo/                      # SEO audit, keyword research, keyword mapping CSV, on-page, technical & local SEO
├── marketing/                # 30-day marketing plan, Facebook calendar CSV, Meta Ads strategy, 10 video scripts, creative brief
├── analytics/                # Tracking implementation plan, GA4/GTM event spec, Meta Pixel/CAPI plan, KPI dashboard
├── reports/                  # Security audit, accessibility report, performance report, QA test results
├── scripts/                  # verify-site.ps1 (automated lint, server startup, route & API verification)
├── .env.example              # Environment variable template for verified client credentials
└── README.md                 # Project & deployment guide
```

---

## Local Development & Verification

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
copy .env.example .env.local
# Fill in verified phone, WhatsApp, address, GA4/GTM/Pixel IDs, and CONTACT_WEBHOOK_URL

# 3. Run development server
npm run dev

# 4. Run production build & lint
npm run build
npm run lint

# 5. Run automated local verification (build + lint + all 13 endpoints + API tests)
powershell -ExecutionPolicy Bypass -File scripts/verify-site.ps1
```

---

## Deployment Guide (Vercel or Node.js Server)

1. **Confirm Client Credentials:** Update `.env.local` (or Vercel Project Environment Variables) with:
   - `NEXT_PUBLIC_SITE_URL` (production domain, e.g., `https://brighttechsecurity.com`)
   - `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_BUSINESS_ADDRESS`
   - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_CONTAINER_ID`, `NEXT_PUBLIC_META_PIXEL_ID`
   - `CONTACT_WEBHOOK_URL` and `META_CAPI_ACCESS_TOKEN` (server-side only)
2. **Deploy:** Connect repository to Vercel (zero-config Next.js 15) or run `npm run build && npm run start` behind Nginx/PM2 with HTTPS.
3. **Post-Deploy Verification:**
   - Submit `/sitemap.xml` in Google Search Console.
   - Verify Google Business Profile for Faridganj, Chandpur.
   - Test `lead_form_submit`, `whatsapp_click`, and `phone_click` in GA4 DebugView and Meta Events Manager.
