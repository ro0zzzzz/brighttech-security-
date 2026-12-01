import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Clock, Info, Globe } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us & Security Consultation | Bright Tech & Security",
  description:
    "Contact Bright Tech & Security in Faridganj, Chandpur for CCTV camera installation, IP camera solutions, DVR/NVR setup, or maintenance support.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const selectedService = params.service || "Security System Consultation";

  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
            Contact &amp; Consultation
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Request a Security Consultation in Faridganj
          </h1>
          <p className="mt-2 text-lg font-medium text-sky-300/90">
            ফরিদগঞ্জ ও চাঁদপুরে সিসিটিভি পরামর্শ ও সাইট ভিজিটের জন্য যোগাযোগ করুন
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-9 lg:col-span-7">
            <h2 className="text-xl font-bold text-white">Send an Inquiry</h2>
            <p className="mt-1 text-sm text-slate-400">
              Share your location and security requirement. All fields are validated before
              submission.
            </p>
            <div className="mt-6">
              <ContactForm defaultService={selectedService} />
            </div>
          </div>

          {/* Direct Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
              <h2 className="text-xl font-bold text-white">Business Location &amp; Channels</h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Service Area &amp; Address</p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.location.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Phone / Helpline</p>
                    <p className="mt-0.5 text-slate-400">
                      {siteConfig.contact.phoneDisplay} • {siteConfig.contact.secondaryPhone}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.contact.email}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">Consultation Hours</p>
                    <p className="mt-0.5 text-slate-400">{siteConfig.businessHours}</p>
                  </div>
                </li>
                {siteConfig.contact.facebookUrl ? (
                  <li className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">Social &amp; Video Channels</p>
                      <a
                        href={siteConfig.contact.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-sky-400 hover:underline"
                      >
                        facebook.com/brighttechandsecurity
                      </a>
                      {siteConfig.contact.youtubeUrl ? (
                        <a
                          href={siteConfig.contact.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block text-sky-400 hover:underline"
                        >
                          youtube.com/@BRIGHTTECHSECURITY
                        </a>
                      ) : null}
                    </div>
                  </li>
                ) : null}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl()}
                  target={siteConfig.contact.whatsappConfigured ? "_blank" : undefined}
                  rel={siteConfig.contact.whatsappConfigured ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.whatsappConfigured
                    ? "Chat on WhatsApp"
                    : "WhatsApp (Pending Number Configuration)"}
                </a>
              </div>
            </div>

            {(!siteConfig.contact.phoneConfigured || !siteConfig.contact.whatsappConfigured) && (
              <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-xs leading-relaxed text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-amber-300">Configuration Status: Pending Client Input</p>
                  <p className="mt-1">
                    Verified phone, WhatsApp number, exact street address, and webhook delivery URL
                    are configured via environment variables in <code>.env.local</code> before
                    production launch.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
