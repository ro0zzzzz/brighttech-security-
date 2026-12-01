import type { Metadata } from "next";
import { ShieldCheck, MapPin, CheckCircle2 } from "lucide-react";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us | Bright Tech & Security — Faridganj, Chandpur",
  description:
    "Learn about Bright Tech & Security, a dedicated CCTV surveillance and security solutions provider serving Faridganj, Chandpur, Bangladesh.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-security-grid border-b border-slate-800/80 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            About Bright Tech &amp; Security
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Reliable Security Technology, Delivered Locally in Faridganj
          </h1>
          <p className="mt-3 text-lg font-medium text-sky-300/90">
            ফরিদগঞ্জ ও চাঁদপুরের জন্য বিশ্বস্ত ও পেশাদার সিসিটিভি এবং সিকিউরিটি সল্যুশন পার্টনার
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Bright Tech &amp; Security is a dedicated CCTV surveillance and security solutions
            provider focused on serving homes, retail businesses, mosques, educational
            institutions, and commercial facilities in Faridganj and surrounding areas of Chandpur
            District.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
            <h2 className="text-xl font-bold text-white">Our Approach</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Every property has unique blind spots, lighting challenges, and recording needs.
              Instead of pushing one-size-fits-all boxes, we begin with a security system
              consultation—assessing entry points, cable routes, and storage requirements before
              installation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1221] p-7">
            <h2 className="text-xl font-bold text-white">Service Area</h2>
            <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
              <p>
                Primary market: Faridganj Upazila and surrounding areas in Chandpur District,
                Bangladesh (exact coverage radius and street office address subject to client
                confirmation).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#0b1221] p-7 sm:p-8">
          <h2 className="text-xl font-bold text-white">Core Commitments</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              "Honest recommendations matched to your actual property layout",
              "Clean, organized cabling and weather-protected outdoor mounting",
              "Clear mobile app training for homeowners and shop managers",
              "Ongoing local maintenance and fault diagnostics",
            ].map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="text-sm text-slate-200">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
