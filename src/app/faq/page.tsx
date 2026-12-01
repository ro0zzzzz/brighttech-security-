import type { Metadata } from "next";
import { FaqClient, type FaqEntry } from "@/components/FaqClient";

export const metadata: Metadata = {
  title: "FAQ | Bright Tech & Security — Faridganj, Chandpur",
  description:
    "Frequently asked questions about CCTV camera installation, IP vs DVR/NVR systems, mobile viewing, and maintenance in Faridganj, Chandpur.",
  alternates: { canonical: "/faq" },
};

const faqs: FaqEntry[] = [
  {
    qEn: "Which areas in Faridganj and Chandpur do you serve?",
    aEn: "Our primary service area is Faridganj Upazila (including Gridkalindia Bazar and surrounding unions) and nearby areas of Chandpur District.",
    qBn: "ফরিদগঞ্জ ও চাঁদপুরের কোন কোন এলাকায় আপনারা সার্ভিস দেন?",
    aBn: "আমাদের মূল সার্ভিস এলাকা ফরিদগঞ্জ উপজেলা (গৃদকালিন্দিয়া বাজার ও আশেপাশের ইউনিয়নসহ) এবং চাঁদপুর জেলার আশেপাশের এলাকা।",
  },
  {
    qEn: "How do I get an accurate price estimate for CCTV installation?",
    aEn: "Because camera count, cable distance, and storage needs vary by building, we recommend a security system consultation first so we can give a transparent, itemized quote without hidden fees.",
    qBn: "সিসিটিভি ইনস্টলেশনের সঠিক খরচ কীভাবে জানতে পারব?",
    aBn: "ক্যামেরার সংখ্যা, ক্যাবলের দূরত্ব ও হার্ডডিস্ক স্টোরেজের ওপর খরচ নির্ভর করে। তাই আমরা প্রথমে সাইট বা চাহিদা দেখে কোনো গোপন চার্জ ছাড়াই সঠিক কোটেশন দিই।",
  },
  {
    qEn: "Can I view my home CCTV from abroad (e.g., Middle East or Europe)?",
    aEn: "Yes. With local Wi-Fi or broadband internet connected to your DVR/NVR, we configure the mobile app so you can view live and recorded footage from anywhere in the world.",
    qBn: "বিদেশে (যেমন মধ্যপ্রাচ্য বা ইউরোপে) থেকে কি মোবাইল অ্যাপে বাসার সিসিটিভি দেখা যাবে?",
    aBn: "হ্যাঁ। আপনার বাসা বা দোকানে ইন্টারনেট (Wi-Fi/ব্রডব্যান্ড) সংযোগ থাকলে আমরা DVR/NVR এবং মোবাইল অ্যাপ সেটআপ করে দেব, যাতে দেশ বা বিদেশের যেকোনো স্থান থেকে লাইভ ও রেকর্ডেড ভিডিও দেখা যায়।",
  },
  {
    qEn: "What is the difference between a DVR and an NVR system?",
    aEn: "A DVR (Digital Video Recorder) works with coaxial analog HD cameras, while an NVR (Network Video Recorder) works with digital IP cameras over Ethernet/PoE cabling.",
    qBn: "DVR এবং NVR সিস্টেমের মধ্যে পার্থক্য কী?",
    aBn: "DVR কো-অ্যাক্সিয়াল এনালগ HD ক্যামেরার সাথে কাজ করে, আর NVR নেটওয়ার্ক/PoE ক্যাবলের মাধ্যমে ডিজিটাল IP ক্যামেরার সাথে কাজ করে।",
  },
  {
    qEn: "Do CCTV cameras keep recording during load-shedding?",
    aEn: "Standard power turns off during outages, but connecting your DVR/NVR and cameras to a UPS or IPS/battery backup keeps recording running uninterrupted.",
    qBn: "বিদ্যুৎ চলে গেলে কি সিসিটিভি ক্যামেরা বন্ধ হয়ে যায়?",
    aBn: "সাধারণ অবস্থায় বিদ্যুৎ না থাকলে ক্যামেরা ও রেকর্ডার বন্ধ থাকে, তবে UPS বা IPS/ব্যাটারি ব্যাকআপের সাথে সংযুক্ত করলে লোডশেডিংয়ের সময়ও রেকর্ডিং চালু রাখা সম্ভব।",
  },
  {
    qEn: "Do you repair or maintain existing CCTV systems installed by someone else?",
    aEn: "Yes. Our Maintenance & Support service covers fault diagnosis, 'No Signal' camera issues, hard drive checks, connector replacement, and mobile app reconnection.",
    qBn: "অন্য কারো মাধ্যমে লাগানো পুরনো সিসিটিভি কি আপনারা মেরামত করেন?",
    aBn: "হ্যাঁ। আমাদের মেইনটেন্যান্স ও সাপোর্ট সেবায় যেকোনো পুরনো সিস্টেমের 'No Signal' সমস্যা, হার্ডডিস্ক চেক, কানেক্টর পরিবর্তন ও মোবাইল অ্যাপ রিকানেক্ট করা হয়।",
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.qEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.aEn,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <FaqClient items={faqs} />
    </>
  );
}
