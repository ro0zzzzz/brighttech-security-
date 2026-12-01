"use client";

import { ShieldCheck, AlertCircle } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";

const blueprintScopes = [
  {
    id: "residential",
    code: "CAD-01 • RESIDENTIAL",
    title: "Residential Perimeter & Gate Coverage",
    titleBn: "বাসাবাড়ির গেট ও বাউন্ডারি নিরাপত্তা",
    category: "Home & Expatriate Family",
    categoryBn: "বাসাবাড়ি ও প্রবাসী পরিবার",
    scope:
      "Entry gate two-way talk or bullet camera, courtyard wide-angle coverage, DVR/NVR in locked interior cabinet, and mobile remote viewing.",
    scopeBn:
      "প্রবেশ গেটে টু-ওয়ে টক বা বুলেট ক্যামেরা, উঠানে ওয়াইড-অ্যাঙ্গেল কভারেজ, নিরাপদ DVR/NVR ক্যাবিনেট এবং মোবাইলে লাইভ ভিউ।",
    status: "Technical CAD Schematic — Client Site Photo Pending",
    statusBn: "টেকনিক্যাল CAD ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    id: "retail",
    code: "CAD-02 • RETAIL",
    title: "Retail Shop, Pharmacy & Bazaar Counter",
    titleBn: "দোকান, ফার্মেসি ও বাজার কাউন্টার",
    category: "Commercial Retail",
    categoryBn: "দোকান ও ব্যবসা প্রতিষ্ঠান",
    scope:
      "Cash-counter detail camera, entrance dome camera, organized PVC conduit wiring, and continuous hard-drive recording.",
    scopeBn:
      "ক্যাশ কাউন্টারে স্পষ্ট ডিটেইল ক্যামেরা, প্রবেশপথে ডোম ক্যামেরা, পরিপাটি পিভিসি পাইপ ক্যাবলিং এবং ২৪/৭ হার্ডডিস্ক রেকর্ডিং।",
    status: "Technical CAD Schematic — Client Site Photo Pending",
    statusBn: "টেকনিক্যাল CAD ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    id: "institution",
    code: "CAD-03 • INSTITUTIONAL",
    title: "Mosque, Madrasa & School Campus",
    titleBn: "মসজিদ, মাদরাসা ও শিক্ষা প্রতিষ্ঠান",
    category: "Institutional",
    categoryBn: "শিক্ষা ও ধর্মীয় প্রতিষ্ঠান",
    scope:
      "Multi-channel NVR/DVR system covering main gates, corridors, and parking/shoe-rack zones with weather-protected outdoor housings.",
    scopeBn:
      "মূল গেট, বারান্দা ও পার্কিং জোন কাভার করতে মাল্টি-চ্যানেল NVR/DVR সিস্টেম এবং ওয়েদারপ্রুফ আউটডোর ক্যামেরা।",
    status: "Technical CAD Schematic — Client Site Photo Pending",
    statusBn: "টেকনিক্যাল CAD ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
  {
    id: "warehouse",
    code: "CAD-04 • WAREHOUSE",
    title: "Warehouse & Commercial Office",
    titleBn: "গুদাম ও বাণিজ্যিক অফিস",
    category: "Warehouse / SME",
    categoryBn: "গুদাম ও অফিস",
    scope:
      "High-definition PoE IP camera network covering loading bays, storage aisles, and reception with UPS-ready recorder placement.",
    scopeBn:
      "লোডিং জোন, স্টোরেজ ও রিসেপশনে হাই-ডেফিনেশন PoE IP ক্যামেরা নেটওয়ার্ক এবং UPS-সাপোর্টেড রেকর্ডার।",
    status: "Technical CAD Schematic — Client Site Photo Pending",
    statusBn: "টেকনিক্যাল CAD ডায়াগ্রাম — ক্লায়েন্ট ছবি যুক্ত হবে",
  },
];

function CadSchematic({ id, label }: { id: string; label: string }) {
  return (
    <svg
      viewBox="0 0 400 180"
      className="h-full w-full"
      role="img"
      aria-label={label}
    >
      <defs>
        <pattern id={`grid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="400" height="180" fill="#080d19" />
      <rect width="400" height="180" fill={`url(#grid-${id})`} />

      {id === "residential" && (
        <g>
          <rect x="44" y="28" width="312" height="124" rx="4" fill="none" stroke="#334155" strokeWidth="2" />
          <rect x="130" y="54" width="140" height="72" rx="3" fill="#0b1221" stroke="#475569" strokeWidth="1.5" />
          <text x="200" y="94" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">HOME + DVR HUB</text>
          <path d="M44 90 L118 55 L118 125 Z" fill="rgba(16,185,129,0.18)" />
          <circle cx="44" cy="90" r="5" fill="#10b981" />
          <text x="54" y="84" fill="#34d399" fontSize="9" fontWeight="700">GATE 2-WAY</text>
          <path d="M356 38 L280 78 L315 112 Z" fill="rgba(14,165,233,0.18)" />
          <circle cx="356" cy="38" r="5" fill="#0ea5e9" />
          <text x="315" y="24" fill="#38bdf8" fontSize="9" fontWeight="700">CH-02</text>
          <path d="M356 142 L280 102 L315 68 Z" fill="rgba(14,165,233,0.18)" />
          <circle cx="356" cy="142" r="5" fill="#0ea5e9" />
        </g>
      )}

      {id === "retail" && (
        <g>
          <rect x="52" y="26" width="296" height="128" rx="4" fill="#0b1221" stroke="#334155" strokeWidth="2" />
          <rect x="78" y="48" width="90" height="44" rx="3" fill="#111a2e" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="123" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="600">CASH COUNTER</text>
          <path d="M52 130 L132 95 L132 145 Z" fill="rgba(16,185,129,0.2)" />
          <circle cx="52" cy="130" r="5" fill="#10b981" />
          <text x="62" y="146" fill="#34d399" fontSize="9" fontWeight="700">ENTRY DOME</text>
          <path d="M320 48 L220 48 L240 105 Z" fill="rgba(14,165,233,0.18)" />
          <circle cx="320" cy="48" r="5" fill="#0ea5e9" />
          <text x="275" y="40" fill="#38bdf8" fontSize="9" fontWeight="700">SHELF CAM</text>
          <rect x="278" y="116" width="52" height="24" rx="3" fill="#111a2e" stroke="#10b981" strokeWidth="1.2" />
          <text x="304" y="131" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="700">4CH DVR</text>
        </g>
      )}

      {id === "institution" && (
        <g>
          <rect x="36" y="34" width="328" height="112" rx="4" fill="#0b1221" stroke="#334155" strokeWidth="2" />
          <line x1="36" y1="90" x2="364" y2="90" stroke="#1e293b" strokeWidth="18" />
          <text x="200" y="93" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="600">MAIN CORRIDOR &amp; GATE</text>
          {[70, 200, 330].map((cx, idx) => (
            <g key={cx}>
              <path d={`M${cx} 44 L${cx - 32} 90 L${cx + 32} 90 Z`} fill="rgba(14,165,233,0.18)" />
              <circle cx={cx} cy="44" r="5" fill="#0ea5e9" />
              <text x={cx} y="29" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="700">{`CAM-0${idx + 1}`}</text>
            </g>
          ))}
        </g>
      )}

      {id === "warehouse" && (
        <g>
          <rect x="40" y="28" width="320" height="124" rx="4" fill="#0b1221" stroke="#334155" strokeWidth="2" />
          <rect x="64" y="44" width="70" height="92" rx="2" fill="#111a2e" stroke="#475569" strokeWidth="1" />
          <rect x="160" y="44" width="70" height="92" rx="2" fill="#111a2e" stroke="#475569" strokeWidth="1" />
          <rect x="270" y="54" width="66" height="36" rx="3" fill="#111a2e" stroke="#10b981" strokeWidth="1.5" />
          <text x="303" y="75" textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">PoE NVR</text>
          <line x1="50" y1="38" x2="270" y2="72" stroke="#0ea5e9" strokeDasharray="4 3" strokeWidth="1.3" />
          <line x1="148" y1="142" x2="270" y2="72" stroke="#0ea5e9" strokeDasharray="4 3" strokeWidth="1.3" />
          <circle cx="50" cy="38" r="5" fill="#0ea5e9" />
          <circle cx="148" cy="142" r="5" fill="#0ea5e9" />
          <text x="270" y="132" fill="#94a3b8" fontSize="9" fontWeight="600">LOADING BAY</text>
        </g>
      )}
    </svg>
  );
}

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
              : "Below are our technical deployment schematics for Faridganj and Chandpur properties. Verified client installation photographs will be added here once supplied."}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              <strong>{isBn ? "স্বচ্ছতা নোটিশ:" : "Transparency Notice:"}</strong>{" "}
              {isBn
                ? "নিচের ডায়াগ্রামগুলো টেকনিক্যাল ক্যাড (CAD) ব্লুপ্রিন্ট—কোনো ভুয়া ইনস্টলেশন ছবি নয়। আসল সাইটের ছবি পেলেই এখানে আপডেট করা হবে।"
                : "Schematics below are technical CAD deployment layouts—not fabricated installation photos. Real client site photographs will be published once provided."}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {blueprintScopes.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1221]"
            >
              <div className="relative h-52 w-full overflow-hidden border-b border-slate-800 bg-[#080d19]">
                <CadSchematic id={item.id} label={item.title} />
                <span className="absolute left-3 top-3 rounded-md border border-sky-500/30 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-400">
                  {item.code}
                </span>
                <span className="absolute bottom-2.5 right-2.5 rounded-md bg-slate-950/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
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
