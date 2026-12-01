"use client";

import { ShieldCheck, MapPin, CheckCircle2 } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";
import { siteConfig } from "@/lib/site-config";

export function AboutClient() {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {isBn ? "ব্রাইট টেক অ্যান্ড সিকিউরিটি সম্পর্কে" : "About Bright Tech & Security"}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {isBn
              ? "ফরিদগঞ্জে স্থানীয় পর্যায়ে নির্ভরযোগ্য সিকিউরিটি প্রযুক্তি"
              : "Reliable Security Technology, Delivered Locally in Faridganj"}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            {isBn
              ? "ব্রাইট টেক অ্যান্ড সিকিউরিটি ফরিদগঞ্জ ও চাঁদপুর জেলার বাসাবাড়ি, দোকান, মসজিদ, শিক্ষা প্রতিষ্ঠান এবং বাণিজ্যিক প্রতিষ্ঠানের জন্য পেশাদার সিসিটিভি ও সিকিউরিটি সল্যুশন সরবরাহকারী প্রতিষ্ঠান।"
              : "Bright Tech & Security is a dedicated CCTV surveillance and security solutions provider focused on serving homes, retail businesses, mosques, educational institutions, and commercial facilities in Faridganj and surrounding areas of Chandpur District."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
            <h2 className="text-xl font-bold text-white">
              {isBn ? "আমাদের কাজের ধরন" : "Our Approach"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {isBn
                ? "প্রতিটি স্থাপনার ব্লাইন্ড স্পট, আলোর অবস্থা ও স্টোরেজ চাহিদা আলাদা। তাই আমরা আগে সাইট কনসাল্টেশন করে সঠিক ক্যামেরা, ক্যাবল রুট ও স্টোরেজ নির্ধারণ করি।"
                : "Every property has unique blind spots, lighting challenges, and recording needs. Instead of pushing one-size-fits-all boxes, we begin with a security system consultation—assessing entry points, cable routes, and storage requirements before installation."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
            <h2 className="text-xl font-bold text-white">
              {isBn ? "অফিস ও সার্ভিস এলাকা" : "Office & Service Area"}
            </h2>
            <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
              <p>{siteConfig.location.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-8">
          <h2 className="text-xl font-bold text-white">
            {isBn ? "আমাদের প্রতিশ্রুতি" : "Core Commitments"}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(isBn
              ? [
                  "প্রকৃত প্রয়োজন অনুযায়ী সৎ পরামর্শ ও সঠিক সিস্টেম নির্বাচন",
                  "পরিচ্ছন্ন ও আবহাওয়া-সুরক্ষিত আউটডোর ক্যাবলিং",
                  "বাসার মালিক ও ম্যানেজারদের জন্য সহজ মোবাইল অ্যাপ প্রশিক্ষণ",
                  "দ্রুত স্থানীয় মেইনটেন্যান্স ও কারিগরি সহায়তা",
                ]
              : [
                  "Honest recommendations matched to your actual property layout",
                  "Clean, organized cabling and weather-protected outdoor mounting",
                  "Clear mobile app training for homeowners and shop managers",
                  "Ongoing local maintenance and fault diagnostics",
                ]
            ).map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="text-sm text-slate-200">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
