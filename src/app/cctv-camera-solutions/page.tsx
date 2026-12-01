import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "cctv-camera-solutions")!;

export const metadata: Metadata = {
  title: "CCTV Camera Solutions in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function CCTVCameraSolutionsPage() {
  return <ServicePageTemplate service={service} />;
}
