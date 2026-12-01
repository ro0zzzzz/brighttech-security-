import type { Metadata } from "next";
import { OurWorkClient } from "@/components/OurWorkClient";

export const metadata: Metadata = {
  title: "Our Work & Deployment Standards | Bright Tech & Security",
  description:
    "Explore Bright Tech & Security installation blueprints and deployment standards for residential, commercial, and institutional sites in Faridganj, Chandpur.",
  alternates: { canonical: "/our-work" },
};

export default function OurWorkPage() {
  return <OurWorkClient />;
}
