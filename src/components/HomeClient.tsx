"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Camera,
  Wifi,
  Server,
  Mic,
  Shield,
  Wrench,
  ArrowRight,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Eye,
  Lock,
} from "lucide-react";
import { services } from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";

const iconMap = {
  camera: Camera,
  wifi: Wifi,
  server: Server,
  mic: Mic,
  shield: Shield,
  wrench: Wrench,
};

export function HomeClient() {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      {/* Hero Section */}
      <section className="bg-security-grid relative overflow-hidden border-b border-slate-800/80 py-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {isBn
                ? "ফরিদগঞ্জ, চাঁদপুর ও আশেপাশের এলাকায় সেবা"
                : "Serving Faridganj, Chandpur & Surrounding Areas"}
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {isBn ? (
                <>
                  বাসা ও ব্যবসার জন্য আধুনিক{" "}
                  <span className="text-sky-400">সিসিটিভি ও সিকিউরিটি সল্যুশন</span>
                </>
              ) : (
                <>
                  Precision CCTV &amp; Security Solutions for{" "}
                  <span className="text-sky-400">Homes &amp; Businesses</span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              {isBn
                ? "ব্রাইট টেক অ্যান্ড সিকিউরিটি ফরিদগঞ্জ ও চাঁদপুরে সাইট-প্ল্যানড সিসিটিভি ক্যামেরা ইনস্টলেশন, আইপি ক্যামেরা, DVR/NVR রেকর্ডিং, টু-ওয়ে টক ক্যামেরা এবং দ্রুত লোকাল মেইনটেন্যান্স সেবা দিয়ে থাকে।"
                : "Bright Tech & Security delivers site-planned CCTV camera installation, IP surveillance, DVR/NVR recording, two-way talk cameras, and prompt local maintenance—so you can monitor your property from anywhere with confidence."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {isBn ? "হোয়াটসঅ্যাপ পরামর্শ" : "WhatsApp Consultation"}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                {isBn ? "সাইট ভিজিট বুক করুন" : "Request Site Assessment"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-slate-500"
              >
                <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                {isBn ? "কল করুন" : "Call Now"}
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {isBn ? "সার্ভিস এলাকা" : "Local Focus"}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {isBn ? "ফরিদগঞ্জ ও চাঁদপুর" : "Faridganj & Chandpur"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {isBn ? "রিমোট ভিউ" : "Remote Access"}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {isBn ? "মোবাইল অ্যাপ সেটআপ" : "Mobile App Setup"}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {isBn ? "সাপোর্ট" : "Support"}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {isBn ? "পরামর্শ ও সার্ভিসিং" : "Consultation & Repair"}
                </p>
              </div>
            </div>
          </div>

          {/* System Architecture Overview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1221]/90 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    {isBn ? "সিস্টেম আর্কিটেকচার" : "System Architecture Overview"}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {isBn ? "ডায়াগ্রাম" : "Illustrative Diagram"}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400">
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {isBn ? "গেট ও বাউন্ডারি ক্যামেরা" : "Perimeter & Entry Cameras"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {isBn ? "আইপি / HD ডোম, বুলেট ও টু-ওয়ে টক" : "IP / HD Dome, Bullet & Two-Way Talk"}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-sky-500/10 px-2 py-1 text-[11px] font-medium text-sky-400">
                    24/7 Watch
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Server className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {isBn ? "DVR / NVR স্টোরেজ কোর" : "DVR / NVR Storage Core"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {isBn ? "লোকাল হার্ডডিস্ক রেকর্ডিং ও প্লেব্যাক" : "Local Hard Drive Retention & Playback"}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-400">
                    Encrypted
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#111a2e] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                      <Lock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {isBn ? "মোবাইল রিমোট ভিউয়িং" : "Mobile Remote Viewing"}
                      </p>
                      <p className="text-xs text-slate-400">
                        {isBn ? "ঢাকা বা বিদেশ থেকে লাইভ দেখুন" : "Monitor from Dhaka or Abroad"}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md bg-indigo-500/10 px-2 py-1 text-[11px] font-medium text-indigo-300">
                    Live View
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            {isBn ? "আমাদের মূল সেবাসমূহ" : "Our Core Services"}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {isBn ? "সম্পূর্ণ সিসিটিভি ও সিকিউরিটি সল্যুশন" : "Complete Surveillance & Security Systems"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {isBn
              ? "বাসাবাড়ির সিঙ্গেল টু-ওয়ে টক ক্যামেরা থেকে শুরু করে দোকান ও প্রতিষ্ঠানের মাল্টি-চ্যানেল আইপি ও DVR/NVR সিস্টেম।"
              : "From single-home two-way talk cameras to multi-channel IP and DVR/NVR setups for shops and institutions."}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Link
                key={service.slug}
                href={service.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1221] p-7 transition hover:border-sky-500/50 hover:bg-[#0e172b]"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-sky-400">
                    {isBn ? service.titleBn : service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {isBn ? service.shortDescBn : service.shortDesc}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                  {isBn ? "বিস্তারিত দেখুন" : "Explore Solution"}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Why Local Faridganj Support Matters */}
      <section className="border-y border-slate-800/80 bg-[#080d19] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                {isBn ? "কেন ব্রাইট টেক অ্যান্ড সিকিউরিটি?" : "Why Bright Tech & Security"}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {isBn
                  ? "অনলাইন কুরিয়ার নয়—ফরিদগঞ্জে সরাসরি লোকাল সার্ভিস"
                  : "Local Accountability Over Courier-Only Hardware"}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {isBn
                  ? "অনলাইন থেকে কুরিয়ারে ক্যামেরা কিনলে সঠিক অ্যাঙ্গেল পরিকল্পনা, নিরাপদ ক্যাবলিং এবং হার্ডডিস্ক বা অ্যাডাপ্টার নষ্ট হলে দ্রুত টেকনিশিয়ান পাওয়া যায় না। আমরা সরাসরি সাইট ভিজিট, ইনস্টলেশন ও লোকাল সাপোর্ট দিই।"
                  : "Buying cameras online often leaves property owners without proper angle planning, weather-safe cabling, or someone to call when a hard drive or power adapter fails. We provide end-to-end local consultation, installation, and maintenance."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  enTitle: "Site-First Consultation",
                  bnTitle: "সাইট-ফার্স্ট পরামর্শ",
                  enDesc: "We evaluate entrances, lighting, and blind spots before recommending cameras.",
                  bnDesc: "ক্যামেরা সাজেস্ট করার আগে প্রবেশপথ, আলো ও ব্লাইন্ড স্পট যাচাই করি।",
                },
                {
                  enTitle: "Clean Cabling & Setup",
                  bnTitle: "পরিচ্ছন্ন ক্যাবলিং",
                  enDesc: "Organized PVC conduit/clip routing and secure power distribution.",
                  bnDesc: "সুরক্ষিত পিভিসি পাইপ/ক্লিপ দিয়ে গোছানো তার ও পাওয়ার সেটআপ।",
                },
                {
                  enTitle: "Expatriate-Friendly Access",
                  bnTitle: "প্রবাসীদের জন্য সহজ এক্সেস",
                  enDesc: "Mobile app setup so families in Faridganj or abroad can check in anytime.",
                  bnDesc: "দেশ বা বিদেশ থেকে যেকোনো সময় মোবাইলে বাসা ও দোকান দেখার সুবিধা।",
                },
                {
                  enTitle: "Local Maintenance",
                  bnTitle: "দ্রুত লোকাল মেইনটেন্যান্স",
                  enDesc: "Dedicated troubleshooting for existing DVR, NVR, and camera systems.",
                  bnDesc: "পুরনো DVR, NVR ও ক্যামেরা সিস্টেমের যেকোনো ত্রুটি দ্রুত সমাধান।",
                },
              ].map((item) => (
                <div
                  key={item.enTitle}
                  className="rounded-xl border border-slate-800 bg-[#0b1221] p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-bold text-white">
                    {isBn ? item.bnTitle : item.enTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {isBn ? item.bnDesc : item.enDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified WIZ Package & Product Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-[#0b1221] via-[#0d1629] to-[#08101e] p-7 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                {isBn ? "জনপ্রিয় প্যাকেজ • ব্রাইট টেক অ্যান্ড সিকিউরিটি" : "Featured Package • Bright Tech & Security"}
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {isBn
                  ? "WIZ কালার অডিও ও টু-ওয়ে টক ৪-চ্যানেল প্যাকেজ"
                  : "WIZ Color Audio & Two-Way Talk 4-Channel Package"}
              </h2>
              <ul className="mt-5 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
                {(isBn
                  ? [
                      "৪টি ২ মেগাপিক্সেল WIZ কালার অডিও বুলেট ক্যামেরা",
                      "১টি টু-ওয়ে টক স্মার্ট ক্যামেরা",
                      "১টি টু-ওয়ে টক ৪-চ্যানেল DVR",
                      "৫০০ জিবি সার্ভেইলেন্স হার্ডডিস্ক",
                      "৩০ মিটার CAT6 ক্যাবল",
                      "৪ জোড়া ভিডিও বালুন ও ৪টি বক্স অ্যাডাপ্টার",
                      "সম্পূর্ণ সেটআপ ও ইনস্টলেশন",
                      "মোবাইল অ্যাপ রিমোট ভিউ সেটআপ",
                    ]
                  : [
                      "4 × 2MP WIZ Color Audio Bullet Cameras",
                      "1 × Two-Way Talk Smart Camera",
                      "1 × Two-Way Talk 4-Channel DVR",
                      "500GB Surveillance Hard Disk",
                      "30 Metres CAT6 Cable",
                      "4 Pairs Video Baluns & 4 Box Adapters",
                      "Complete Setup & Installation",
                      "Mobile App Remote Viewing Setup",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(
                    "আসসালামু আলাইকুম, আমি WIZ Color Audio & Two-Way Talk 4-Channel Package-এর বর্তমান দাম ও বিস্তারিত জানতে চাই।"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {isBn ? "হোয়াটসঅ্যাপে প্যাকেজ দাম জানুন" : "Ask Package Price on WhatsApp"}
                </a>
                <Link
                  href="/contact?service=CCTV%20Camera%20Solutions"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-500/50"
                >
                  {isBn ? "সাইট কনসাল্টেশন বুক করুন" : "Book Site Consultation"}
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
              {[
                {
                  src: "/images/products/wiz-color-audio-camera.png",
                  alt: "2MP WIZ Color Audio Bullet Camera",
                  label: isBn ? "WIZ কালার অডিও ক্যামেরা" : "WIZ Color Audio Camera",
                },
                {
                  src: "/images/products/two-way-talk-camera.png",
                  alt: "Two-Way Talk Smart Camera",
                  label: isBn ? "টু-ওয়ে টক ক্যামেরা" : "Two-Way Talk Camera",
                },
                {
                  src: "/images/products/two-way-talk-4-channel-dvr.webp",
                  alt: "Two-Way Talk 4-Channel DVR",
                  label: isBn ? "৪-চ্যানেল DVR ইউনিট" : "4-Channel DVR Unit",
                },
              ].map((prod) => (
                <div
                  key={prod.src}
                  className="flex flex-col items-center justify-between rounded-xl border border-slate-800 bg-[#060a13] p-4 text-center"
                >
                  <div className="flex h-36 w-full items-center justify-center">
                    <Image
                      src={prod.src}
                      alt={prod.alt}
                      width={180}
                      height={140}
                      loading="eager"
                      className="max-h-32 w-auto object-contain"
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-slate-200">{prod.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
