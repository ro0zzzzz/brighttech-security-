"use client";

import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { usePreferences } from "@/components/PreferencesProvider";

interface CTABannerProps {
  title?: string;
  titleBn?: string;
  subtitle?: string;
  subtitleBn?: string;
  serviceContext?: string;
}

export function CTABanner({
  title = "Need a Security System Consultation in Faridganj?",
  titleBn = "ফরিদগঞ্জ বা চাঁদপুরে সিসিটিভি সল্যুশন প্রয়োজন?",
  subtitle = "Request an on-site security assessment for your home, shop, mosque, school, or commercial facility.",
  subtitleBn = "আপনার বাসা, দোকান, মসজিদ, স্কুল বা অফিসের নিরাপত্তার জন্য সরাসরি সাইট ভিজিট ও পরামর্শ নিন।",
  serviceContext = "general",
}: CTABannerProps) {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-br from-[#0e172a] via-[#0b1221] to-[#08101e] p-8 sm:p-12">
        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              {isBn ? "ব্রাইট টেক অ্যান্ড সিকিউরিটি • ফরিদগঞ্জ, চাঁদপুর" : "Bright Tech & Security • Faridganj, Chandpur"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {isBn ? titleBn : title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {isBn ? subtitleBn : subtitle}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <a
              href={getWhatsAppUrl(`আসসালামু আলাইকুম, আমি ${serviceContext} সম্পর্কে জানতে চাই।`)}
              target={siteConfig.contact.whatsappConfigured ? "_blank" : undefined}
              rel={siteConfig.contact.whatsappConfigured ? "noopener noreferrer" : undefined}
              onClick={() => trackEvent("whatsapp_click", { placement: "cta_banner", service: serviceContext })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {isBn ? "হোয়াটসঅ্যাপে কথা বলুন" : "WhatsApp Inquiry"}
            </a>
            <a
              href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
              onClick={() => trackEvent("phone_click", { placement: "cta_banner", service: serviceContext })}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-500/50 hover:bg-slate-800"
            >
              <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
              {isBn ? "সরাসরি কল করুন" : "Call Consultation"}
            </a>
            <Link
              href={`/contact?service=${encodeURIComponent(serviceContext)}`}
              onClick={() => trackEvent("service_inquiry_click", { service: serviceContext })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              {isBn ? "অনুরোধ পাঠান" : "Book Consultation"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
