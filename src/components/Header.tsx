"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

const serviceLinks = [
  { href: "/cctv-camera-solutions", label: "CCTV Camera Solutions" },
  { href: "/ip-camera-solutions", label: "IP Camera Solutions" },
  { href: "/dvr-and-nvr-systems", label: "DVR & NVR Systems" },
  { href: "/two-way-talk-cameras", label: "Two-Way Talk Cameras" },
  { href: "/cctv-installation-services", label: "CCTV Installation" },
  { href: "/maintenance-and-support", label: "Maintenance & Support" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060a13]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-white transition hover:opacity-90"
          aria-label="Bright Tech & Security Home"
        >
          <span className="flex h-10 w-14 items-center justify-center overflow-hidden rounded-lg bg-white px-1 py-0.5 shadow-sm">
            <Image
              src={siteConfig.brand.logoPath}
              alt="Bright Tech & Security official logo"
              width={56}
              height={38}
              className="h-full w-auto object-contain"
              priority
            />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-slate-100 sm:text-base">
              Bright Tech &amp; Security
            </span>
            <span className="block text-[11px] font-medium text-sky-400">
              Faridganj, Chandpur
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          <Link href="/" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-slate-300 transition hover:text-white">
            About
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
              Services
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
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/our-work" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Our Work
          </Link>
          <Link href="/faq" className="text-sm font-medium text-slate-300 transition hover:text-white">
            FAQ
          </Link>
          <Link href="/contact" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
            onClick={() => trackEvent("phone_click", { placement: "header" })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            {siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneDisplay : "Call Inquiry"}
          </a>
          <a
            href={getWhatsAppUrl()}
            target={siteConfig.contact.whatsappConfigured ? "_blank" : undefined}
            rel={siteConfig.contact.whatsappConfigured ? "noopener noreferrer" : undefined}
            onClick={() => trackEvent("whatsapp_click", { placement: "header" })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0b1221] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              Home
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              About Us
            </Link>
            <div className="border-y border-slate-800/80 py-2">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Services
              </p>
              {serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-sky-400"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link href="/our-work" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              Our Work
            </Link>
            <Link href="/faq" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              FAQ
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800">
              Contact Us
            </Link>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
                onClick={() => {
                  trackEvent("phone_click", { placement: "mobile_menu" });
                  setMobileOpen(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                onClick={() => {
                  trackEvent("whatsapp_click", { placement: "mobile_menu" });
                  setMobileOpen(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3 py-2.5 text-xs font-semibold text-slate-950"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
