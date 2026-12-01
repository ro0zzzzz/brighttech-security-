import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Security Consultation | Bright Tech & Security",
  description:
    "Contact Bright Tech & Security in Faridganj, Chandpur for CCTV camera installation, IP camera solutions, DVR/NVR setup, or maintenance support.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const selectedService = params.service || "Security System Consultation";

  return <ContactClient selectedService={selectedService} />;
}
