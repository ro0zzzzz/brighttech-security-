import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Bright Tech & Security — Faridganj, Chandpur",
  description:
    "Learn about Bright Tech & Security, a dedicated CCTV surveillance and security solutions provider serving Faridganj, Chandpur, Bangladesh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutClient />;
}
