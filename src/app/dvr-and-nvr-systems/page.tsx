import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "dvr-and-nvr-systems")!;

export const metadata: Metadata = {
  title: "DVR and NVR Systems in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function DVRNVRSystemsPage() {
  return <ServicePageTemplate service={service} />;
}
