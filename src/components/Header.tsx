"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone, ChevronDown, Sun, Moon } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { usePreferences } from "@/components/PreferencesProvider";

const serviceLinks = [
  { href: "/cctv-camera-solutions", en: "CCTV Camera Solutions", bn: "সিসিটিভি ক্যামেরা সল্যুশন" },
  { href: "/ip-camera-solutions", en: "IP Camera Solutions", bn: "আইপি ক্যামেরা সল্যুশন" },
  { href: "/dvr-and-nvr-systems", en: "DVR & NVR Systems", bn: "ডিভিআর ও এনভিআর সিস্টেম" },
  { href: "/two-way-talk-cameras", en: "Two-Way Talk Cameras", bn: "টু-ওয়ে টক ক্যামেরা" },
  { href: "/cctv-installation-services", en: "CCTV Installation", bn: "সিসিটিভি ইনস্টলেশন" },
  { href: "/maintenance-and-support", en: "Maintenance & Support", bn: "মেইনটেন্যান্স ও সাপোর্ট" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { lang, toggleLang, theme, toggleTheme } = usePreferences();

  const isBn = lang === "bn";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060a13]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-white transition hover:opacity-90"
          aria-label="Bright Tech & Security Home"
        >
          <span className="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white px-1 py-0.5 shadow-sm">
            <Image
              src={siteConfig.brand.logoPath}
              alt="Bright Tech & Security official logo"
              width={56}
              height={38}
              className="h-full w-auto object-contain"
              priority
            />
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold tracking-tight text-slate-100 sm:text-base">
              {isBn ? siteConfig.nameBn : siteConfig.name}
            </span>
            <span className="block truncate text-[11px] font-medium text-sky-400">
              {isBn ? "ফরিদগঞ্জ, চাঁদপুর" : "Faridganj, Chandpur"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
          <Link href="/" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {isBn ? "হোম" : "Home"}
          </Link>
          <Link href="/about" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {isBn ? "আমাদের সম্পর্কে" : "About"}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="flex items-center gap-1 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {isBn ? "সেবাসমূহ" : "Services"}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="rounded-xl border border-slate-800 bg-[#0b1221] p-2 shadow-2xl">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/70 hover:text-sky-400"
                    >
                      {isBn ? item.bn : item.en}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/our-work" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {isBn ? "প্রজেক্ট" : "Our Work"}
          </Link>
          <Link href="/faq" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {isBn ? "প্রশ্নোত্তর" : "FAQ"}
          </Link>
          <Link href="/contact" className="text-sm font-medium text-slate-300 transition hover:text-white">
            {isBn ? "যোগাযোগ" : "Contact"}
          </Link>
        </nav>

        {/* Controls & Desktop CTAs */}
        <div className="flex items-center gap-2">
          {/* Language Switch */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isBn ? "Switch to English" : "বাংলায় দেখুন"}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900/70 px-2.5 text-xs font-bold tracking-wide text-slate-200 transition hover:border-sky-500/50 hover:text-white"
          >
            <span className={!isBn ? "text-sky-400" : "text-slate-400"}>EN</span>
            <span className="text-slate-600">/</span>
            <span className={isBn ? "text-sky-400" : "text-slate-400"}>বাং</span>
          </button>

          {/* Day / Night Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Day Mode" : "Switch to Night Mode"}
            title={theme === "dark" ? "Day Mode" : "Night Mode"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 transition hover:border-sky-500/50 hover:text-white"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-sky-400" aria-hidden="true" />
            )}
          </button>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
              onClick={() => trackEvent("phone_click", { placement: "header" })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              {siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneDisplay : isBn ? "কল করুন" : "Call"}
            </a>
            <a
              href={getWhatsAppUrl()}
              target={siteConfig.contact.whatsappConfigured ? "_blank" : undefined}
              rel={siteConfig.contact.whatsappConfigured ? "noopener noreferrer" : undefined}
              onClick={() => trackEvent("whatsapp_click", { placement: "header" })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              {isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-900 hover:text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0b1221] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              {isBn ? "হোম" : "Home"}
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              {isBn ? "আমাদের সম্পর্কে" : "About Us"}
            </Link>
            <div className="border-y border-slate-800/80 py-2">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {isBn ? "সেবাসমূহ" : "Services"}
              </p>
              {serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                >
                  {isBn ? item.bn : item.en}
                </Link>
              ))}
            </div>
            <Link href="/our-work" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              {isBn ? "প্রজেক্ট ও ব্লুপ্রিন্ট" : "Our Work"}
            </Link>
            <Link href="/faq" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              {isBn ? "প্রশ্নোত্তর (FAQ)" : "FAQ"}
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              {isBn ? "যোগাযোগ" : "Contact Us"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
