import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, AlertCircle } from "lucide-react";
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
    image: "/images/blueprints/residential-cctv.jpg",
    imageAlt: "Illustrative isometric residential CCTV perimeter deployment blueprint",
    status: "Illustrative Blueprint — Client Site Photo Pending",
  },
  {
    title: "Retail Shop, Pharmacy & Bazaar Counter",
    titleBn: "দোকান, ফার্মেসি ও বাজার কাউন্টার",
    category: "Commercial Retail",
    scope:
      "Cash-counter detail camera, entrance dome camera, organized PVC conduit wiring, and continuous hard-drive recording.",
    image: null,
    imageAlt: "Illustrative retail shop surveillance zone diagram",
    status: "Illustrative Blueprint — Client Site Photo Pending",
  },
  {
    title: "Mosque, Madrasa & School Campus",
    titleBn: "মসজিদ, মাদরাসা ও শিক্ষা প্রতিষ্ঠান",
    category: "Institutional",
    scope:
      "Multi-channel NVR/DVR system covering main gates, corridors, and parking/shoe-rack zones with weather-protected outdoor housings.",
    image: "/images/blueprints/institution-cctv.jpg",
    imageAlt: "Illustrative isometric institutional campus CCTV deployment blueprint",
    status: "Illustrative Blueprint — Client Site Photo Pending",
  },
  {
    title: "Warehouse & Commercial Office",
    titleBn: "গুদাম ও বাণিজ্যিক অফিস",
    category: "Warehouse / SME",
    scope:
      "High-definition PoE IP camera network covering loading bays, storage aisles, and reception with UPS-ready recorder placement.",
    image: null,
    imageAlt: "Illustrative warehouse PoE IP camera topology diagram",
    status: "Illustrative Blueprint — Client Site Photo Pending",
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
            Below are our illustrative deployment architectures for Faridganj and Chandpur
            properties. Verified client installation photographs will be added here once supplied.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              <strong>Transparency Notice:</strong> Visuals below are illustrative deployment
              blueprints—not fabricated installation photos. Real client site photographs will be
              published once provided.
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
              <div className="relative h-52 w-full overflow-hidden border-b border-slate-800 bg-[#080d19]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="bg-security-grid flex h-full w-full items-center justify-center p-6">
                    <svg
                      viewBox="0 0 320 140"
                      className="h-full w-full max-w-xs"
                      aria-label={item.imageAlt}
                      role="img"
                    >
                      <rect x="20" y="20" width="280" height="100" rx="8" fill="#0B1221" stroke="#1E293B" strokeWidth="2" />
                      <circle cx="70" cy="50" r="8" fill="#0EA5E9" />
                      <path d="M70 50 L150 28 L150 72 Z" fill="rgba(14,165,233,0.18)" />
                      <circle cx="250" cy="90" r="8" fill="#10B981" />
                      <path d="M250 90 L170 68 L170 112 Z" fill="rgba(16,185,129,0.18)" />
                      <rect x="142" y="58" width="36" height="24" rx="4" fill="#111A2E" stroke="#38BDF8" strokeWidth="1.5" />
                      <line x1="78" y1="50" x2="142" y2="70" stroke="#38BDF8" strokeDasharray="4 3" strokeWidth="1.5" />
                      <line x1="242" y1="90" x2="178" y2="70" stroke="#10B981" strokeDasharray="4 3" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}
                <span className="absolute bottom-2.5 right-2.5 rounded-md bg-slate-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur-sm">
                  {item.status}
                </span>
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
