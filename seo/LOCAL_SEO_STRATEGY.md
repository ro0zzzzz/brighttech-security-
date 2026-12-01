# Local SEO Strategy — Bright Tech & Security (Faridganj, Chandpur)

**Date:** 2026-12-01  
**Primary Market:** Faridganj Upazila, Chandpur District, Bangladesh  
**Goal:** Capture local Map Pack and organic searches for CCTV sales, installation, and maintenance in Faridganj & Chandpur without fabricating locations or unverified claims.

---

## 1. Google Business Profile (GBP) Setup & Optimization Checklist

Because `search_web` on `2026-12-01` confirmed very few dedicated local CCTV websites in Faridganj, a verified GBP listing is the single highest-leverage local acquisition channel.

- [ ] **Business Name:** `Bright Tech & Security` (exact real-world name; do not stuff keywords like "Best CCTV Shop" into the GBP title).
- [ ] **Primary Category:** `Security System Supplier` or `Security System Installation Service` (add the other as a secondary category).
- [ ] **Additional Categories:** `Closed Circuit Television` (if available in region), `Computer Repair Service` / `Electronics Store` (only if actually offered).
- [ ] **Address / Service Area:**
  - If operating from a physical shop/office in Faridganj: verify exact street/bazar address (`[Street/Market Address Pending Client Confirmation]`).
  - If operating as a mobile/service-area technician team without a walk-in storefront: configure as a **Service Area Business (SAB)** covering Faridganj Upazila and selected Chandpur areas.
- [ ] **Phone & Website:** Add verified Bangladesh mobile number (`+880 1XXX-XXXXXX` once confirmed) and live production URL (`NEXT_PUBLIC_SITE_URL`).
- [ ] **Business Hours:** Confirm exact opening/closing days (e.g., Saturday–Thursday or 7 days, Friday hours).
- [ ] **Services List in GBP:** Add all 6 core offerings:
  1. CCTV Camera Solutions (HD / Full-Color Night Vision)
  2. IP Camera Solutions (Wi-Fi & PoE)
  3. DVR & NVR Recording Systems
  4. Two-Way Talk Cameras (Imou, EZVIZ, TP-Link Tapo — subject to stocked brands)
  5. CCTV Installation Services (Home, Shop, Office, School)
  6. CCTV Maintenance & Repair
- [ ] **Photos & Updates:** Upload real photos of neat conduit wiring, DVR/NVR rack/box setups, and camera mounting in Faridganj/Chandpur (never stock photos).
- [ ] **Reviews Strategy:** After completing real installations, share the direct GBP review link via WhatsApp and ask satisfied customers to mention their area (e.g., Faridganj Bazar, Chandpur) and service type naturally.

---

## 2. NAP Consistency & Pending Client Placeholders

All citations (Website Footer, `/contact`, GBP, Facebook Page, local directories) must use **100% identical** Name, Address, and Phone (NAP):

| Field | Current Value in `src/lib/site-config.ts` | Action Required Before Launch |
| :--- | :--- | :--- |
| **Name** | `Bright Tech & Security` | Confirmed |
| **Address** | `Faridganj, Chandpur, Bangladesh (Exact street address pending client confirmation)` | Replace with exact shop/office address or confirm SAB status |
| **Phone** | `[Phone Pending Client Confirmation]` | Set `NEXT_PUBLIC_BUSINESS_PHONE` |
| **WhatsApp** | `""` (falls back to `/contact?intent=whatsapp`) | Set `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| **Email** | `info@brighttechsecurity.example.com` | Set `NEXT_PUBLIC_BUSINESS_EMAIL` |
| **Google Maps** | `""` | Set `NEXT_PUBLIC_GOOGLE_MAPS_URL` after GBP verification |
| **Facebook Page** | `""` | Set `NEXT_PUBLIC_FACEBOOK_PAGE_URL` |

---

## 3. Local Citations & Bangladesh Directory Strategy

Once NAP is finalized and live:
1. **Facebook Business Page:** Essential in Bangladesh; link back to the website, enable WhatsApp button, and post Bangla/English installation tips.
2. **Bing Places & Apple Business Connect:** Sync from GBP for broader map coverage.
3. **Bangladesh Local Directories (Verify legitimacy before submitting):**
   - Local Chandpur/Faridganj business portals and Bangladesh Yellow Pages / tech service listings (e.g., `amarkarigor.com` or verified local trade directories).
   - **Rule:** Only submit to reputable directories; avoid paid spam backlink packages.

---

## 4. Bilingual Content Strategy (English + Bangla)

In Chandpur and Faridganj, buyers frequently search in **Bangla** for price/installation (`ফরিদগঞ্জ সিসিটিভি ক্যামেরা`, `সিসি ক্যামেরা দাম চাঁদপুর`) and in **English/Banglish** for technical specs (`IP camera`, `DVR NVR`, `two way talk camera`).

- **URLs & Primary Navigation:** Keep clean English URLs (`/cctv-installation-services`) for shareability and technical clarity.
- **On-Page Bilingual Integration:**
  - Include natural Bangla section headings, bullet summaries, and FAQ Q&As on key pages (`/`, `/cctv-installation-services`, `/faq`, `/contact`).
  - Include a Bangla WhatsApp pre-filled greeting (already implemented in `getWhatsAppUrl()` in `src/lib/site-config.ts`).
- **Local Trust Content Ideas (Post-Launch Blog/Case Studies):**
  - *How to Choose Night Vision CCTV for Shops in Faridganj Bazar*
  - *4-Camera vs. 8-Camera DVR Setup Guide for Homes in Chandpur*
  - *Protecting Outdoor CCTV Cables from Monsoon Rain & Voltage Fluctuations*
