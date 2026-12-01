import type { Metadata } from "next";
import { services } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

const service = services.find((s) => s.slug === "two-way-talk-cameras")!;

export const metadata: Metadata = {
  title: "Two-Way Talk Cameras in Faridganj, Chandpur",
  description: service.shortDesc,
  alternates: { canonical: service.href },
};

export default function TwoWayTalkCamerasPage() {
  return <ServicePageTemplate service={service} />;
}
