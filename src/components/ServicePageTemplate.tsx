"use client";

import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, ShieldCheck, Phone, MessageCircle } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { services } from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/lib/site-config";
import { CTABanner } from "@/components/CTABanner";
import { usePreferences } from "@/components/PreferencesProvider";

interface ServicePageTemplateProps {
  service: ServiceItem;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const { lang } = usePreferences();
  const isBn = lang === "bn";
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const activeFaq = isBn ? service.faqBn : service.faq;
  const activeHighlights = isBn ? service.highlightsBn : service.highlights;
  const activeUseCases = isBn ? service.useCasesBn : service.useCases;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDesc,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
      areaServed: "Faridganj, Chandpur, Bangladesh",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-security-grid border-b border-slate-800/80 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={service.productImage ? "grid items-center gap-10 lg:grid-cols-12" : ""}>
            <div className={service.productImage ? "lg:col-span-7" : "max-w-3xl"}>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {isBn ? "ফরিদগঞ্জ ও চাঁদপুর সিকিউরিটি সল্যুশন" : "Faridganj & Chandpur Security Solutions"}
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {isBn ? service.titleBn : service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {isBn ? service.shortDescBn : service.shortDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(`আসসালামু আলাইকুম, আমি ${service.title} (${service.titleBn}) সম্পর্কে জানতে চাই।`)}
                  target={siteConfig.contact.whatsappConfigured ? "_blank" : undefined}
                  rel={siteConfig.contact.whatsappConfigured ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {isBn ? "হোয়াটসঅ্যাপ পরামর্শ" : "WhatsApp Consultation"}
                </a>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  {isBn ? "সাইট ভিজিট অনুরোধ" : "Request Site Assessment"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.contact.phoneConfigured ? siteConfig.contact.phoneHref : "/contact"}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {isBn ? "কল করুন" : "Call Now"}
                </a>
              </div>
            </div>

            {service.productImage ? (
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1221] p-6">
                  <div className="flex h-64 items-center justify-center rounded-xl bg-slate-950/60 p-4">
                    <Image
                      src={service.productImage}
                      alt={service.productImageAlt || service.title}
                      width={420}
                      height={320}
                      className="max-h-56 w-auto object-contain"
                      priority
                    />
                  </div>
                  <p className="mt-3 text-center text-xs text-slate-400">
                    {service.productImageAlt}
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Highlights & Use Cases */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-8">
            <h2 className="text-xl font-bold text-white">
              {isBn ? "এই সেবায় যা যা থাকছে" : "What This Solution Includes"}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {isBn
                ? "স্থানীয় বিদ্যুৎ ও আবহাওয়ার উপযোগী বাস্তবসম্মত ইঞ্জিনিয়ারিং।"
                : "Practical, site-verified engineering tailored for local power and weather conditions."}
            </p>
            <ul className="mt-6 space-y-4">
              {activeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-slate-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-8">
            <h2 className="text-xl font-bold text-white">
              {isBn ? "ফরিদগঞ্জে ব্যবহারের ক্ষেত্রসমূহ" : "Ideal Applications in Faridganj"}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {isBn
                ? "যেসব স্থানে এই সিস্টেম সবচেয়ে নির্ভরযোগ্য নিরাপত্তা দেয়।"
                : "Recommended environments where this system delivers reliable deterrence and visibility."}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {activeUseCases.map((useCase) => (
                <div
                  key={useCase}
                  className="rounded-xl border border-slate-800/90 bg-[#111a2e] p-4 text-sm font-medium text-slate-200"
                >
                  {useCase}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-sky-500/20 bg-sky-500/5 p-4 text-xs leading-relaxed text-slate-300">
              <strong className="text-sky-400">
                {isBn ? "স্বচ্ছ পরামর্শ নোট:" : "Transparent Consultation Note:"}
              </strong>{" "}
              {isBn
                ? "আপনার সাইটের প্রয়োজনীয়তা যাচাই করার পরেই নির্দিষ্ট ক্যামেরা মডেল, স্টোরেজ ও সঠিক মূল্য জানানো হয়।"
                : "Exact camera models, storage capacity, and pricing are confirmed only after reviewing your site requirements—never quoted with hidden charges."}
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="border-t border-slate-800/80 bg-[#080d19] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white">
            {isBn ? "সাধারণ প্রশ্নোত্তর" : "Frequently Asked Questions"}
          </h2>
          <div className="mt-6 space-y-4">
            {activeFaq.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-800 bg-[#0b1221] p-6">
                <h3 className="text-base font-semibold text-white">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-xl font-bold text-white">
          {isBn ? "অন্যান্য সিকিউরিটি সেবাসমূহ" : "Explore Related Security Services"}
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {otherServices.map((rel) => (
            <Link
              key={rel.slug}
              href={rel.href}
              className="group rounded-2xl border border-slate-800 bg-[#0b1221] p-6 transition hover:border-sky-500/50"
            >
              <h3 className="text-base font-semibold text-white group-hover:text-sky-400">
                {isBn ? rel.titleBn : rel.title}
              </h3>
              <p className="mt-3 text-sm text-slate-400">
                {isBn ? rel.shortDescBn : rel.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner serviceContext={service.title} />
    </>
  );
}
