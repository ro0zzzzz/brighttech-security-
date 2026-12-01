import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Bright Tech & Security | CCTV Camera & Security Solutions in Faridganj, Chandpur",
  description:
    "Professional CCTV camera installation, IP camera solutions, DVR/NVR systems, two-way talk cameras, and maintenance in Faridganj, Chandpur, Bangladesh.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
