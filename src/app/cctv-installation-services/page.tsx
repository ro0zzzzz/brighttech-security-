import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "cctv-installation-services")!;

export const metadata: Metadata = {
  title: "CCTV Installation Services in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function CCTVInstallationServicesPage() {
  return <ServicePageTemplate service={service} />;
}
