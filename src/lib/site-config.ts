/**
 * Centralized verified configuration for Bright Tech & Security.
 * Verified client details from Bright_Tech_Security_Video_Assets are used as
 * defaults and can be overridden via environment variables.
 * Unconfirmed fields (email, hours, tracking IDs, delivery keys) remain
 * explicitly marked as pending/not configured.
 */

const rawPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+880 1620-451073";
const rawWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801620451073";
const rawEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "";
const rawAddress =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
  "গৃদকালিন্দিয়া বাজার, আব্দুর রশিদ সুপার মার্কেট, ফরিদগঞ্জ, চাঁদপুর (Gridkalindia Bazar, Abdur Rashid Super Market, Faridganj, Chandpur)";
const rawFacebook =
  process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL ||
  "https://www.facebook.com/brighttechandsecurity";
const rawLogo =
  process.env.NEXT_PUBLIC_BRAND_LOGO_PATH ||
  "/images/brand/bright-tech-security-logo.png";

export const siteConfig = {
  name: "Bright Tech & Security",
  nameBn: "ব্রাইট টেক অ্যান্ড সিকিউরিটি",
  tagline: "Trusted CCTV Surveillance & Security Solutions in Faridganj, Chandpur",
  taglineBn: "ফরিদগঞ্জ ও চাঁদপুরে নির্ভরযোগ্য সিসিটিভি ও সিকিউরিটি সল্যুশন",
  description:
    "Professional CCTV camera installation, IP camera solutions, DVR & NVR systems, two-way talk cameras, maintenance, and security system consultation in Faridganj, Chandpur, Bangladesh.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://brighttech-security.vercel.app"),
  location: {
    upazila: "Faridganj",
    upazilaBn: "ফরিদগঞ্জ",
    district: "Chandpur",
    districtBn: "চাঁদপুর",
    country: "Bangladesh",
    countryBn: "বাংলাদেশ",
    serviceArea: "Faridganj and surrounding areas in Chandpur District",
    serviceAreaBn: "ফরিদগঞ্জ ও চাঁদপুর জেলার আশেপাশের এলাকা",
    address: rawAddress,
    googleMapsUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "",
  },
  contact: {
    phoneDisplay: rawPhone,
    phoneHref: `tel:${rawPhone.replace(/[^+\d]/g, "")}`,
    phoneConfigured: Boolean(rawPhone && !rawPhone.includes("X")),
    whatsappNumber: rawWhatsapp,
    whatsappConfigured: Boolean(rawWhatsapp && !rawWhatsapp.includes("X")),
    email: rawEmail || "Pending client confirmation",
    emailConfigured: Boolean(rawEmail && !rawEmail.includes("example.com")),
    facebookUrl: rawFacebook,
    youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/@BRIGHTTECHSECURITY",
    secondaryPhone: "01319279099",
  },
  tracking: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  brand: {
    logoPath: rawLogo,
    logoConfigured: Boolean(rawLogo),
    colors: {
      primaryBg: "#060A13",
      surfaceBg: "#0B1221",
      cardBg: "#111A2E",
      accentCyan: "#0EA5E9",
      accentEmerald: "#10B981",
    },
  },
  businessHours:
    process.env.NEXT_PUBLIC_BUSINESS_HOURS ||
    "Pending client confirmation (Call or WhatsApp +880 1620-451073 for appointment)",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const baseMessage =
    customMessage ||
    "আসসালামু আলাইকুম, আমি Bright Tech & Security থেকে সিসিটিভি/সিকিউরিটি সল্যুশন সম্পর্কে জানতে চাই।";
  const encoded = encodeURIComponent(baseMessage);
  if (siteConfig.contact.whatsappConfigured) {
    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
  }
  return `/contact?intent=whatsapp&message=${encoded}`;
}
