"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FacebookIcon, YouTubeIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";
import { usePreferences } from "@/components/PreferencesProvider";

export function ContactClient({ selectedService }: { selectedService: string }) {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            {isBn ? "যোগাযোগ ও পরামর্শ" : "Contact & Consultation"}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {isBn
              ? "ফরিদগঞ্জ ও চাঁদপুরে সিসিটিভি পরামর্শের জন্য যোগাযোগ করুন"
              : "Request a Security Consultation in Faridganj"}
          </h1>
          <p className="mt-3 text-base text-slate-300">
            {isBn
              ? "সরাসরি কল, হোয়াটসঅ্যাপ বা নিচের ফর্মের মাধ্যমে আপনার বাসা বা প্রতিষ্ঠানের তথ্য পাঠান।"
              : "Reach out by phone, WhatsApp, or the inquiry form below to schedule a site assessment."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-9 lg:col-span-7">
            <h2 className="text-xl font-bold text-white">
              {isBn ? "অনুরোধ পাঠান" : "Send an Inquiry"}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {isBn
                ? "আপনার এলাকা ও প্রয়োজনীয়তা লিখুন। আমরা দ্রুত যোগাযোগ করব।"
                : "Share your location and security requirement. All fields are validated before submission."}
            </p>
            <div className="mt-6">
              <ContactForm defaultService={selectedService} />
            </div>
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
              <h2 className="text-xl font-bold text-white">
                {isBn ? "অফিসের ঠিকানা ও যোগাযোগ" : "Business Location & Channels"}
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      {isBn ? "ঠিকানা ও সার্ভিস এলাকা" : "Service Area & Address"}
                    </p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.location.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      {isBn ? "ফোন / হেল্পলাইন" : "Phone / Helpline"}
                    </p>
                    <p className="mt-0.5 text-slate-400">
                      {siteConfig.contact.phoneDisplay} • {siteConfig.contact.secondaryPhone}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      {isBn ? "ইমেইল" : "Email"}
                    </p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      {isBn ? "পরামর্শের সময়" : "Consultation Hours"}
                    </p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.businessHours}</p>
                  </div>
                </li>
                {siteConfig.contact.facebookUrl ? (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                      <FacebookIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-white">
                        {isBn ? "ফেসবুক পেজ" : "Facebook Page"}
                      </p>
                      <a
                        href={siteConfig.contact.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block break-all text-sky-400 hover:underline"
                      >
                        facebook.com/brighttechandsecurity
                      </a>
                    </div>
                  </li>
                ) : null}
                {siteConfig.contact.youtubeUrl ? (
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400">
                      <YouTubeIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-white">
                        {isBn ? "ইউটিউব চ্যানেল" : "YouTube Channel"}
                      </p>
                      <a
                        href={siteConfig.contact.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block break-all text-sky-400 hover:underline"
                      >
                        youtube.com/@BRIGHTTECHSECURITY
                      </a>
                    </div>
                  </li>
                ) : null}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {isBn ? "হোয়াটসঅ্যাপে মেসেজ করুন" : "Chat on WhatsApp"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
