import type { Metadata } from "next";
import { Camera, ShieldCheck, AlertCircle } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Our Work & Deployment Standards | Bright Tech & Security",
  description:
    "Explore Bright Tech & Security installation blueprints and deployment standards for residential, commercial, and institutional sites in Faridganj, Chandpur.",
  alternates: { canonical: "/our-work" },
};

const blueprintScopes = [
  {
    title: "Residential Perimeter & Gate Coverage",
    titleBn: "বাসাবাড়ির গেট ও বাউন্ডারি নিরাপত্তা",
    category: "Home & Expatriate Family",
    scope:
      "Entry gate two-way talk or bullet camera, courtyard wide-angle coverage, DVR/NVR in locked interior cabinet, and mobile remote viewing.",
    status: "Client Installation Photo Placeholder — Awaiting Verified Client Photos",
  },
  {
    title: "Retail Shop, Pharmacy & Bazaar Counter",
    titleBn: "দোকান, ফার্মেসি ও বাজার কাউন্টার",
    category: "Commercial Retail",
    scope:
      "Cash-counter detail camera, entrance dome camera, organized PVC conduit wiring, and continuous hard-drive recording.",
    status: "Client Installation Photo Placeholder — Awaiting Verified Client Photos",
  },
  {
    title: "Mosque, Madrasa & School Campus",
    titleBn: "মসজিদ, মাদরাসা ও শিক্ষা প্রতিষ্ঠান",
    category: "Institutional",
    scope:
      "Multi-channel NVR/DVR system covering main gates, corridors, and parking/shoe-rack zones with weather-protected outdoor housings.",
    status: "Client Installation Photo Placeholder — Awaiting Verified Client Photos",
  },
  {
    title: "Warehouse & Commercial Office",
    titleBn: "গুদাম ও বাণিজ্যিক অফিস",
    category: "Warehouse / SME",
    scope:
      "High-definition PoE IP camera network covering loading bays, storage aisles, and reception with UPS-ready recorder placement.",
    status: "Client Installation Photo Placeholder — Awaiting Verified Client Photos",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Our Work &amp; Deployment Blueprints
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Installation Standards &amp; Project Scopes
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Below are our standard deployment architectures for Faridganj and Chandpur properties.
            Verified client installation photographs will be published here once provided and
            approved by the client.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              <strong>Transparency Notice:</strong> Bright Tech &amp; Security does not use stock
              photographs disguised as completed local installations. Real project photos will
              replace these documented placeholders upon client submission.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {blueprintScopes.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1221]"
            >
              <div className="flex h-44 flex-col items-center justify-center border-b border-slate-800 bg-[#080d19] px-6 text-center">
                <Camera className="h-8 w-8 text-slate-600" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {item.status}
                </p>
              </div>
              <div className="p-6">
                <span className="inline-block rounded-md bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-400">
                  {item.category}
                </span>
                <h2 className="mt-3 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-1 text-xs font-medium text-sky-300/90">{item.titleBn}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.scope}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
