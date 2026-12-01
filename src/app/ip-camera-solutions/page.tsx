import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "ip-camera-solutions")!;

export const metadata: Metadata = {
  title: "IP Camera Solutions in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function IPCameraSolutionsPage() {
  return <ServicePageTemplate service={service} />;
}
