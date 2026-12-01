"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FacebookIcon, YouTubeIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { usePreferences } from "@/components/PreferencesProvider";

export function Footer() {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      <footer className="border-t border-slate-800/80 bg-[#050811] text-slate-400">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-12">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <span className="flex h-10 w-14 items-center justify-center overflow-hidden rounded-lg bg-white px-1 py-0.5">
                  <Image
                    src={siteConfig.brand.logoPath}
                    alt="Bright Tech & Security official logo"
                    width={56}
                    height={38}
                    className="h-full w-auto object-contain"
                  />
                </span>
                <span className="text-base font-bold">
                  {isBn ? siteConfig.nameBn : siteConfig.name}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {isBn
                  ? `${siteConfig.taglineBn}। বাসা, দোকান, স্কুল ও প্রতিষ্ঠানের জন্য সিসিটিভি ক্যামেরা ইনস্টলেশন, আইপি ক্যামেরা, DVR/NVR এবং মেইনটেন্যান্স সেবা।`
                  : `${siteConfig.tagline}. ${siteConfig.description}`}
              </p>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                {isBn ? "সিকিউরিটি সল্যুশন" : "Security Solutions"}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/cctv-camera-solutions" className="hover:text-sky-400">
                    {isBn ? "সিসিটিভি ক্যামেরা সল্যুশন" : "CCTV Camera Solutions"}
                  </Link>
                </li>
                <li>
                  <Link href="/ip-camera-solutions" className="hover:text-sky-400">
                    {isBn ? "আইপি ক্যামেরা সল্যুশন" : "IP Camera Solutions"}
                  </Link>
                </li>
                <li>
                  <Link href="/dvr-and-nvr-systems" className="hover:text-sky-400">
                    {isBn ? "ডিভিআর ও এনভিআর সিস্টেম" : "DVR and NVR Systems"}
                  </Link>
                </li>
                <li>
                  <Link href="/two-way-talk-cameras" className="hover:text-sky-400">
                    {isBn ? "টু-ওয়ে টক ক্যামেরা" : "Two-Way Talk Cameras"}
                  </Link>
                </li>
                <li>
                  <Link href="/cctv-installation-services" className="hover:text-sky-400">
                    {isBn ? "সিসিটিভি ইনস্টলেশন সার্ভিস" : "CCTV Installation Services"}
                  </Link>
                </li>
                <li>
                  <Link href="/maintenance-and-support" className="hover:text-sky-400">
                    {isBn ? "মেইনটেন্যান্স ও সাপোর্ট" : "Maintenance & Support"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                {isBn ? "প্রতিষ্ঠান ও সহায়তা" : "Company & Support"}
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-sky-400">
                    {isBn ? "আমাদের সম্পর্কে" : "About Us"}
                  </Link>
                </li>
                <li>
                  <Link href="/our-work" className="hover:text-sky-400">
                    {isBn ? "প্রজেক্ট ও ব্লুপ্রিন্ট" : "Our Work / Projects"}
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-sky-400">
                    {isBn ? "সাধারণ প্রশ্নোত্তর (FAQ)" : "FAQ"}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-sky-400">
                    {isBn ? "যোগাযোগ ও পরামর্শ" : "Contact & Consultation"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Verified Location & Contact */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                {isBn ? "ঠিকানা ও যোগাযোগ" : "Location & Contact"}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.location.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <a
                    href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
                    onClick={() => trackEvent("phone_click", { placement: "footer" })}
                    className="hover:text-white"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </span>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { placement: "footer" })}
                    className="hover:text-white"
                  >
                    {isBn ? "হোয়াটসঅ্যাপ মেসেজ" : "WhatsApp Inquiry"}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{siteConfig.contact.email}</span>
                </li>
                {siteConfig.contact.facebookUrl ? (
                  <li className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <FacebookIcon className="h-3.5 w-3.5" />
                    </span>
                    <a
                      href={siteConfig.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Facebook Page
                    </a>
                  </li>
                ) : null}
                {siteConfig.contact.youtubeUrl ? (
                  <li className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400">
                      <YouTubeIcon className="h-3.5 w-3.5" />
                    </span>
                    <a
                      href={siteConfig.contact.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      YouTube (@BRIGHTTECHSECURITY)
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <p>
              {isBn
                ? "ফরিদগঞ্জ ও চাঁদপুর এলাকায় নির্ভরযোগ্য সিকিউরিটি সেবা।"
                : "Serving Faridganj, Chandpur & surrounding areas."}
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800 bg-[#060a13]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
            onClick={() => trackEvent("phone_click", { placement: "mobile_sticky_bar" })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
            {isBn ? "সরাসরি কল করুন" : "Call Now"}
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { placement: "mobile_sticky_bar" })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2.5 text-xs font-semibold text-slate-950"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
          </a>
        </div>
      </div>
    </>
  );
}
