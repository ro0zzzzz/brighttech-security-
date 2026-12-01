# Meta Pixel & Conversions API (CAPI) Plan — Bright Tech & Security

**Prepared:** 2026-12-01  
**Credential Status:** **NOT CONFIGURED** (`NEXT_PUBLIC_META_PIXEL_ID` and `META_CAPI_ACCESS_TOKEN` empty)

---

## 1. Browser-Side Meta Pixel Mapping

Implemented in `src/components/AnalyticsScripts.tsx` and `src/lib/analytics.ts`:

| Website Action | Standard Meta Event | Parameters |
|---|---|---|
| Page Load | `PageView` | Automatic |
| `lead_form_submit` | `Lead` | `service`, `area` |
| `whatsapp_click` | `Contact` | `placement`, `service` |
| `phone_click` | `Contact` | `placement`, `service` |
| `service_inquiry_click` | `ViewContent` | `service` |

---

## 2. Server-Side Conversions API (CAPI) Architecture

For resilient attribution when browser ad-blockers or iOS privacy settings block client pixels:
- **Trigger Point:** Inside `src/app/api/contact/route.ts` after lead validation succeeds.
- **Endpoint:** `https://graph.facebook.com/v21.0/${NEXT_PUBLIC_META_PIXEL_ID}/events?access_token=${META_CAPI_ACCESS_TOKEN}`
- **Event Deduplication:** Generate a `event_id` (UUID) on the client, pass it in `fbq('track', 'Lead', {...}, { eventID })` and in the `POST /api/contact` body so Meta deduplicates browser + server events.
- **PII Hashing:** Hash `ph` (phone) with SHA-256 (lowercase, E.164 format `8801XXXXXXXXX`) before sending to Meta CAPI.
- **Security Rule:** `META_CAPI_ACCESS_TOKEN` must remain strictly server-side (never prefixed with `NEXT_PUBLIC_`).
