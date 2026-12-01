# GA4 & GTM Event Specification — Bright Tech & Security

**Prepared:** 2026-12-01  
**Implementation File:** `src/lib/analytics.ts`  
**Credential Status:** **NOT CONFIGURED** (`NEXT_PUBLIC_GA4_MEASUREMENT_ID` & `NEXT_PUBLIC_GTM_CONTAINER_ID` empty)

---

## 1. Custom Event Dictionary

| Event Name | Trigger Condition | Parameters | GA4 Conversion? |
|---|---|---|---|
| `whatsapp_click` | Any click on a WhatsApp CTA (`Header`, `CTABanner`, `Footer`, `ContactPage`, `ServicePageTemplate`) | `placement`, `service`, `location` | Yes (Key Event) |
| `phone_click` | Any click on a Call / Phone CTA | `placement`, `service`, `location` | Yes (Key Event) |
| `lead_form_submit` | Successful `200 OK` response from `POST /api/contact` | `service`, `area`, `location` | Yes (Primary Key Event) |
| `service_inquiry_click` | Click on "Book Consultation" / service inquiry link | `service`, `location` | No (Micro-conversion) |

---

## 2. DataLayer Payload Schema

Every call to `trackEvent(eventName, params)` pushes the following structure to `window.dataLayer`:

```json
{
  "event": "lead_form_submit",
  "business_name": "Bright Tech & Security",
  "location": "Faridganj, Chandpur",
  "timestamp": "2026-12-01T12:00:00.000Z",
  "service": "IP Camera Solutions",
  "area": "Faridganj"
}
```

---

## 3. GTM Tag & Trigger Mapping

1. **GA4 Configuration Tag**: Fires on `All Pages` using `{{GA4 Measurement ID}}`.
2. **Custom Event Trigger — `ce_whatsapp_click`**: Event name equals `whatsapp_click` → Fires GA4 Event `whatsapp_click`.
3. **Custom Event Trigger — `ce_phone_click`**: Event name equals `phone_click` → Fires GA4 Event `phone_click`.
4. **Custom Event Trigger — `ce_lead_form_submit`**: Event name equals `lead_form_submit` → Fires GA4 Event `generate_lead` / `lead_form_submit`.
