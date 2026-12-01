# KPI Dashboard Specification — Bright Tech & Security

**Prepared:** 2026-12-01  
**Data Policy:** No fabricated baseline numbers. All metrics begin recording only after GA4, GTM, Meta Pixel, and Google Search Console are connected in production.

---

## 1. Executive Lead-Generation KPIs

| KPI | Formula / Source | Reporting Cadence |
|---|---|---|
| **Total Qualified Inquiries** | `lead_form_submit` + verified WhatsApp + Phone inquiries | Weekly |
| **Website Conversion Rate** | `(lead_form_submit + whatsapp_click + phone_click) / Total Sessions` | Weekly |
| **Cost Per Lead (CPL) — Meta Ads** | `Ad Spend (BDT) / Meta Leads & Messaging Conversations` | Weekly |
| **Site Survey Booking Rate** | `Site Surveys Scheduled / Total Inquiries` (manual CRM log) | Monthly |
| **Installation Close Rate** | `Completed Installations / Site Surveys Scheduled` | Monthly |

---

## 2. Channel & SEO KPIs

- **Local Organic Visibility (GSC):** Impressions, clicks, and average position for Faridganj & Chandpur CCTV queries (Bangla + English).
- **Google Business Profile (GBP):** Profile views, direction requests, website clicks, and call clicks.
- **Service Demand Mix:** Breakdown of `lead_form_submit` and `whatsapp_click` by `service` parameter (CCTV, IP Camera, DVR/NVR, Two-Way Talk, Maintenance).

---

## 3. Recommended Dashboard Tools

- **Looker Studio (Free):** Connect GA4 + Google Search Console for unified SEO and website conversion reporting.
- **Meta Ads Manager:** Track Reach, Click-to-WhatsApp Conversations, CPL (BDT), and Frequency.
