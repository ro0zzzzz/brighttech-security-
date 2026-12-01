"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle, Globe } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
              <span className="text-base font-bold">{siteConfig.name}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {siteConfig.taglineBn}। {siteConfig.description}
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Security Solutions
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/cctv-camera-solutions" className="hover:text-sky-400">CCTV Camera Solutions</Link></li>
              <li><Link href="/ip-camera-solutions" className="hover:text-sky-400">IP Camera Solutions</Link></li>
              <li><Link href="/dvr-and-nvr-systems" className="hover:text-sky-400">DVR and NVR Systems</Link></li>
              <li><Link href="/two-way-talk-cameras" className="hover:text-sky-400">Two-Way Talk Cameras</Link></li>
              <li><Link href="/cctv-installation-services" className="hover:text-sky-400">CCTV Installation Services</Link></li>
              <li><Link href="/maintenance-and-support" className="hover:text-sky-400">Maintenance &amp; Support</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Company &amp; Support
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-sky-400">About Us</Link></li>
              <li><Link href="/our-work" className="hover:text-sky-400">Our Work / Projects</Link></li>
              <li><Link href="/faq" className="hover:text-sky-400">FAQ (প্রশ্নোত্তর)</Link></li>
              <li><Link href="/contact" className="hover:text-sky-400">Contact &amp; Consultation</Link></li>
            </ul>
          </div>

          {/* Verified Location & Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Location &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{siteConfig.location.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
                  onClick={() => trackEvent("phone_click", { placement: "footer" })}
                  className="hover:text-white"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl()}
                  onClick={() => trackEvent("whatsapp_click", { placement: "footer" })}
                  className="hover:text-white"
                >
                  {siteConfig.contact.whatsappConfigured ? "WhatsApp Inquiry" : "WhatsApp (Via Inquiry Form)"}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </li>
              {siteConfig.contact.facebookUrl ? (
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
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
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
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
          <p>Serving Faridganj, Chandpur &amp; surrounding areas (subject to client confirmation).</p>
        </div>
      </div>
    </footer>
  );
}
