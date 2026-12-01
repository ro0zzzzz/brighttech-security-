"use client";

import { HelpCircle } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";

export interface FaqEntry {
  qEn: string;
  aEn: string;
  qBn: string;
  aBn: string;
}

export function FaqClient({ items }: { items: FaqEntry[] }) {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "সাধারণ প্রশ্নোত্তর" : "Frequently Asked Questions"}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {isBn
              ? "সিসিটিভি ও সিকিউরিটি সিস্টেম সম্পর্কে সাধারণ প্রশ্নোত্তর"
              : "Common Questions About CCTV & Security Systems"}
          </h1>
          <p className="mt-3 text-base text-slate-300">
            {isBn
              ? "সিসিটিভি ইনস্টলেশন, মোবাইল অ্যাপ সেটআপ ও সার্ভিসিং সম্পর্কে প্রয়োজনীয় তথ্য।"
              : "Clear answers on CCTV installation, mobile viewing, power backup, and maintenance."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.qEn} className="rounded-2xl border border-slate-800 bg-[#0b1221] p-6 sm:p-7">
              <h2 className="text-base font-bold text-white sm:text-lg">
                {isBn ? item.qBn : item.qEn}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {isBn ? item.aBn : item.aEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
