import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "FAQ | Bright Tech & Security — Faridganj, Chandpur",
  description:
    "Frequently asked questions about CCTV camera installation, IP vs DVR/NVR systems, mobile viewing, and maintenance in Faridganj, Chandpur.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  {
    q: "ফরিদগঞ্জ ও চাঁদপুরের কোন কোন এলাকায় আপনারা সার্ভিস দেন?",
    a: "আমাদের মূল ফোকাস ফরিদগঞ্জ উপজেলা এবং চাঁদপুর জেলার আশেপাশের এলাকা (ক্লায়েন্টের নিশ্চিতকরণ ও সাইটের দূরত্ব সাপেক্ষে)।",
  },
  {
    q: "How do I get an accurate price estimate for CCTV installation?",
    a: "Because camera count, cable distance, and storage needs vary by building, we recommend a security system consultation first so we can give a transparent, itemized quote without hidden fees.",
  },
  {
    q: "বিদেশে (যেমন মধ্যপ্রাচ্য বা ইউরোপে) থেকে কি মোবাইল অ্যাপে বাসার সিসিটিভি দেখা যাবে?",
    a: "হ্যাঁ। আপনার বাসা বা দোকানে ইন্টারনেট (Wi-Fi/ব্রডব্যান্ড) সংযোগ থাকলে আমরা DVR/NVR এবং মোবাইল অ্যাপ সেটআপ করে দেব, যাতে দেশ বা বিদেশের যেকোনো স্থান থেকে লাইভ ও রেকর্ডেড ভিডিও দেখা যায়।",
  },
  {
    q: "What is the difference between a DVR and an NVR system?",
    a: "A DVR (Digital Video Recorder) works with coaxial analog HD cameras, while an NVR (Network Video Recorder) works with digital IP cameras over Ethernet/PoE cabling.",
  },
  {
    q: "বিদ্যুৎ চলে গেলে কি সিসিটিভি ক্যামেরা বন্ধ হয়ে যায়?",
    a: "সাধারণ অবস্থায় বিদ্যুৎ না থাকলে ক্যামেরা ও রেকর্ডার বন্ধ থাকে, তবে UPS বা IPS/ব্যাটারি ব্যাকআপের সাথে সংযুক্ত করলে লোডশেডিংয়ের সময়ও রেকর্ডিং চালু রাখা সম্ভব।",
  },
  {
    q: "Do you repair or maintain existing CCTV systems installed by someone else?",
    a: "Yes. Our Maintenance & Support service covers fault diagnosis, 'No Signal' camera issues, hard drive checks, connector replacement, and mobile app reconnection.",
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Frequently Asked Questions
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Common Questions About CCTV &amp; Security Systems
          </h1>
          <p className="mt-3 text-base text-slate-300">
            সিসিটিভি ক্যামেরা ইনস্টলেশন, মোবাইল অ্যাপ সেটআপ ও সার্ভিসিং সম্পর্কে সাধারণ প্রশ্নোত্তর।
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-2xl border border-slate-800 bg-[#0b1221] p-6 sm:p-7">
              <h2 className="text-base font-bold text-white sm:text-lg">{item.q}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
