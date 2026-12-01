"use client";

import Image from "next/image";
import { ShieldCheck, AlertCircle } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";

const blueprintScopes = [
  {
    title: "Residential Perimeter & Gate Coverage",
    titleBn: "বাসাবাড়ির গেট ও বাউন্ডারি নিরাপত্তা",
    category: "Home & Expatriate Family",
    categoryBn: "বাসাবাড়ি ও প্রবাসী পরিবার",
    scope:
      "Entry gate two-way talk or bullet camera, courtyard wide-angle coverage, DVR/NVR in locked interior cabinet, and mobile remote viewing.",
    scopeBn:
      "প্রবেশ গেটে টু-ওয়ে টক বা বুলেট ক্যামেরা, উঠানে ওয়াইড-অ্যাঙ্গেল কভারেজ, নিরাপদ DVR/NVR ক্যাবিনেট এবং মোবাইলে লাইভ ভিউ।",
    image: "/images/blueprints/residential-cctv.jpg",
    imageAlt: "Illustrative isometric residential CCTV perimeter deployment blueprint",
    status: "Illustrative Blueprint — Client Site Photo Pending",
    statusBn: "ব্লুপ্রিন্ট ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    title: "Retail Shop, Pharmacy & Bazaar Counter",
    titleBn: "দোকান, ফার্মেসি ও বাজার কাউন্টার",
    category: "Commercial Retail",
    categoryBn: "দোকান ও ব্যবসা প্রতিষ্ঠান",
    scope:
      "Cash-counter detail camera, entrance dome camera, organized PVC conduit wiring, and continuous hard-drive recording.",
    scopeBn:
      "ক্যাশ কাউন্টারে স্পষ্ট ডিটেইল ক্যামেরা, প্রবেশপথে ডোম ক্যামেরা, পরিপাটি পিভিসি পাইপ ক্যাবলিং এবং ২৪/৭ হার্ডডিস্ক রেকর্ডিং।",
    image: null,
    imageAlt: "Illustrative retail shop surveillance zone diagram",
    status: "Illustrative Blueprint — Client Site Photo Pending",
    statusBn: "ব্লুপ্রিন্ট ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    title: "Mosque, Madrasa & School Campus",
    titleBn: "মসজিদ, মাদরাসা ও শিক্ষা প্রতিষ্ঠান",
    category: "Institutional",
    categoryBn: "শিক্ষা ও ধর্মীয় প্রতিষ্ঠান",
    scope:
      "Multi-channel NVR/DVR system covering main gates, corridors, and parking/shoe-rack zones with weather-protected outdoor housings.",
    scopeBn:
      "মূল গেট, বারান্দা ও পার্কিং জোন কাভার করতে মাল্টি-চ্যানেল NVR/DVR সিস্টেম এবং ওয়েদারপ্রুফ আউটডোর ক্যামেরা।",
    image: "/images/blueprints/institution-cctv.jpg",
    imageAlt: "Illustrative isometric institutional campus CCTV deployment blueprint",
    status: "Illustrative Blueprint — Client Site Photo Pending",
    statusBn: "ব্লুপ্রিন্ট ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    title: "Warehouse & Commercial Office",
    titleBn: "গুদাম ও বাণিজ্যিক অফিস",
    category: "Warehouse / SME",
    categoryBn: "গুদাম ও অফিস",
    scope:
      "High-definition PoE IP camera network covering loading bays, storage aisles, and reception with UPS-ready recorder placement.",
    scopeBn:
      "লোডিং জোন, স্টোরেজ ও রিসেপশনে হাই-ডেফিনেশন PoE IP ক্যামেরা নেটওয়ার্ক এবং UPS-সাপোর্টেড রেকর্ডার।",
    image: null,
    imageAlt: "Illustrative warehouse PoE IP camera topology diagram",
    status: "Illustrative Blueprint — Client Site Photo Pending",
    statusBn: "ব্লুপ্রিন্ট ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
];

export function OurWorkClient() {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "আমাদের প্রজেক্ট ও ডেপ্লয়মেন্ট স্ট্যান্ডার্ড" : "Our Work & Deployment Blueprints"}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {isBn ? "ইনস্টলেশন স্ট্যান্ডার্ড ও প্রজেক্ট স্কোপ" : "Installation Standards & Project Scopes"}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {isBn
              ? "ফরিদগঞ্জ ও চাঁদপুরের বিভিন্ন স্থাপনার জন্য আমাদের স্ট্যান্ডার্ড সিসিটিভি ডেপ্লয়মেন্ট আর্কিটেকচার। ক্লায়েন্টের আসল ইনস্টলেশন ছবি পাওয়া গেলে এখানে যুক্ত করা হবে।"
              : "Below are our illustrative deployment architectures for Faridganj and Chandpur properties. Verified client installation photographs will be added here once supplied."}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              <strong>{isBn ? "স্বচ্ছতা নোটিশ:" : "Transparency Notice:"}</strong>{" "}
              {isBn
                ? "নিচের ছবিগুলো কেবল আর্কিটেকচারাল ব্লুপ্রিন্ট—কোনো ভুয়া ইনস্টলেশন ছবি নয়। আসল সাইটের ছবি পেলেই এখানে আপডেট করা হবে।"
                : "Visuals below are illustrative deployment blueprints—not fabricated installation photos. Real client site photographs will be published once provided."}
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
                  {isBn ? item.statusBn : item.status}
                </span>
              </div>
              <div className="p-6">
                <span className="inline-block rounded-md bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-400">
                  {isBn ? item.categoryBn : item.category}
                </span>
                <h2 className="mt-3 text-lg font-bold text-white">
                  {isBn ? item.titleBn : item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {isBn ? item.scopeBn : item.scope}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
