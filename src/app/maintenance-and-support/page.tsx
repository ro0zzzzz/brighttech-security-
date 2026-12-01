import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "maintenance-and-support")!;

export const metadata: Metadata = {
  title: "CCTV Maintenance and Support in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function MaintenanceAndSupportPage() {
  return <ServicePageTemplate service={service} />;
}
