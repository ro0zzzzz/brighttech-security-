import { NextResponse } from "next/server";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

async function deliverViaResend(lead: {
  name: string;
  phone: string;
  area: string;
  service: string;
  message: string;
  receivedAt: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const toEmail = process.env.CONTACT_RECIPIENT_EMAIL;

  if (!apiKey || !fromEmail || !toEmail) return false;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `New Inquiry: ${lead.service} (${lead.area})`,
      text: [
        `Bright Tech & Security — New Customer Inquiry`,
        `Received: ${lead.receivedAt}`,
        `Name: ${lead.name}`,
        `Phone/WhatsApp: ${lead.phone}`,
        `Area: ${lead.area}`,
        `Service: ${lead.service}`,
        `Message: ${lead.message}`,
      ].join("\n"),
    }),
  });

  return res.ok;
}

async function deliverViaWebhook(
  webhookUrl: string,
  lead: Record<string, string>
): Promise<boolean> {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  return res.ok;
}

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { ok: false, message: "Too many requests. Please wait a few minutes before retrying." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Honeypot check for automated bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, deliveryStatus: "ignored_bot", message: "Inquiry received." },
        { status: 200 }
      );
    }

    const name = sanitizeText(body.name, 100);
    const phone = sanitizeText(body.phone, 20);
    const area = sanitizeText(body.area, 100) || "Faridganj, Chandpur";
    const service = sanitizeText(body.service, 100) || "Security System Consultation";
    const message = sanitizeText(body.message, 1200);

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid name." },
        { status: 400 }
      );
    }

    if (!/^[+\d\s-]{8,18}$/.test(phone)) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, message: "Please provide more details about your requirement." },
        { status: 400 }
      );
    }

    const leadPayload = {
      name,
      phone,
      area,
      service,
      message,
      receivedAt: new Date().toISOString(),
      source: "bright-tech-security-web",
    };

    const resendConfigured = Boolean(
      process.env.RESEND_API_KEY &&
        process.env.RESEND_FROM_EMAIL &&
        process.env.CONTACT_RECIPIENT_EMAIL
    );
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL || "";

    let resendDelivered = false;
    let webhookDelivered = false;

    if (resendConfigured) {
      try {
        resendDelivered = await deliverViaResend(leadPayload);
      } catch (err) {
        console.error("[contact-api] Resend delivery failed:", err instanceof Error ? err.message : "unknown");
      }
    }

    if (webhookUrl) {
      try {
        webhookDelivered = await deliverViaWebhook(webhookUrl, leadPayload);
      } catch (err) {
        console.error("[contact-api] Webhook delivery failed:", err instanceof Error ? err.message : "unknown");
      }
    }

    const deliveryStatus =
      resendDelivered && webhookDelivered
        ? "delivered_resend_and_webhook"
        : resendDelivered
          ? "delivered_resend"
          : webhookDelivered
            ? "delivered_webhook"
            : resendConfigured || webhookUrl
              ? "delivery_failed_fallback_logged"
              : "not_configured_validated_only";

    // Privacy-conscious log: never log raw phone, name, or message PII
    console.info("[contact-api] Inquiry processed:", {
      area: leadPayload.area,
      service: leadPayload.service,
      deliveryStatus,
      receivedAt: leadPayload.receivedAt,
    });

    return NextResponse.json(
      {
        ok: true,
        deliveryStatus,
        liveDeliveryConfigured: resendConfigured || Boolean(webhookUrl),
        message:
          "আপনার অনুরোধ সফলভাবে গৃহীত হয়েছে। Bright Tech & Security-এর পক্ষ থেকে শীঘ্রই যোগাযোগ করা হবে।",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request format." },
      { status: 400 }
    );
  }
}
