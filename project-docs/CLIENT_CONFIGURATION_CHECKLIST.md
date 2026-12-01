# Client Configuration Checklist — Bright Tech & Security

**Updated:** 2026-12-01 (Post-Asset Integration)  
**Config Files:** `src/lib/site-config.ts`, `.env.local`, `.env.example`

| Item | Current Value / Status | Env Variable / File Location | Status |
|---|---|---|---|
| **Business Phone** | `+880 1620-451073` | `NEXT_PUBLIC_BUSINESS_PHONE` | **PASS** (Integrated) |
| **WhatsApp Number** | `8801620451073` (`wa.me/8801620451073`) | `NEXT_PUBLIC_WHATSAPP_NUMBER` | **PASS** (Integrated) |
| **Full Street Address** | `গৃদকালিন্দিয়া বাজার, আব্দুর রশিদ সুপার মার্কেট, ফরিদগঞ্জ, চাঁদপুর` | `NEXT_PUBLIC_BUSINESS_ADDRESS` | **PASS** (Integrated) |
| **Facebook Page URL** | `https://www.facebook.com/brighttechandsecurity` | `NEXT_PUBLIC_FACEBOOK_PAGE_URL` | **PASS** (Integrated) |
| **Official Logo** | `/images/brand/bright-tech-security-logo.png` | `NEXT_PUBLIC_BRAND_LOGO_PATH` | **PASS** (Integrated) |
| **Product Photos (3 items)** | `wiz-color-audio-camera.png`, `two-way-talk-camera.png`, `two-way-talk-4-channel-dvr.webp` | `public/images/products/` | **PASS** (Integrated) |
| **Production Domain** | `https://brighttechsecurity.example.com` | `NEXT_PUBLIC_SITE_URL` | **NOT CONFIGURED** |
| **Business Email** | `Pending client confirmation` | `NEXT_PUBLIC_BUSINESS_EMAIL` | **NOT CONFIGURED** |
| **Google Maps URL** | Empty | `NEXT_PUBLIC_GOOGLE_MAPS_URL` | **NOT CONFIGURED** |
| **Business Hours** | `Pending client confirmation` | `NEXT_PUBLIC_BUSINESS_HOURS` | **NOT CONFIGURED** |
| **Real Installation Photos (`/our-work`)** | Documented placeholder cards | `src/app/our-work/page.tsx` | **NOT CONFIGURED** |
| **GA4 / GTM / Meta Pixel / CAPI** | Empty | `.env.local` | **NOT CONFIGURED** |
| **Contact Form Delivery (Resend / Webhook)** | Empty | `.env.local` | **NOT CONFIGURED** |
