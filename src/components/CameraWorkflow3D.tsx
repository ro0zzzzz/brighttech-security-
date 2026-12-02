"use client";

import { useEffect, useState } from "react";
import { Play, Pause } from "lucide-react";
import { usePreferences } from "@/components/PreferencesProvider";

interface WorkflowStep {
  num: string;
  enTitle: string;
  bnTitle: string;
  enDesc: string;
  bnDesc: string;
  enBadge: string;
  bnBadge: string;
}

const steps: WorkflowStep[] = [
  {
    num: "01",
    enTitle: "Camera Mounting & Angle Alignment",
    bnTitle: "ক্যামেরা মাউন্টিং ও অ্যাঙ্গেল সেটিং",
    enDesc:
      "Weatherproof cameras are mounted at key entry points and angled to eliminate blind spots at gates, alleys, and counters.",
    bnDesc:
      "গেট, গলি বা দোকানের কাউন্টারে ওয়েদারপ্রুফ ক্যামেরা সঠিক উচ্চতা ও অ্যাঙ্গেলে মাউন্ট করা হয় যাতে কোনো ব্লাইন্ড স্পট না থাকে।",
    enBadge: "STEP 01 • MOUNTING",
    bnBadge: "ধাপ ০১ • মাউন্টিং",
  },
  {
    num: "02",
    enTitle: "Protected Cabling & Power",
    bnTitle: "পিভিসি পাইপ ক্যাবলিং ও পাওয়ার",
    enDesc:
      "CAT6 / coaxial lines run neatly inside PVC conduit with video baluns and box adapters for stable power and clean signal.",
    bnDesc:
      "পিভিসি পাইপের ভেতর দিয়ে CAT6 বা কো-অ্যাক্সিয়াল ক্যাবল, ভিডিও বালুন ও বক্স অ্যাডাপ্টার দিয়ে নিরাপদ সংযোগ দেওয়া হয়।",
    enBadge: "STEP 02 • CABLING",
    bnBadge: "ধাপ ০২ • ক্যাবলিং",
  },
  {
    num: "03",
    enTitle: "DVR / NVR Recording & 2-Way Audio",
    bnTitle: "DVR/NVR রেকর্ডিং ও টু-ওয়ে অডিও",
    enDesc:
      "All camera feeds record 24/7 onto the 500GB+ surveillance hard drive while Two-Way Talk cameras carry live voice.",
    bnDesc:
      "সব ক্যামেরার ভিডিও ২৪/৭ হার্ডডিস্কে সেভ হতে থাকে এবং টু-ওয়ে টক ক্যামেরার মাধ্যমে সরাসরি কথা বলা ও শোনা যায়।",
    enBadge: "STEP 03 • RECORDING",
    bnBadge: "ধাপ ০৩ • রেকর্ডিং",
  },
  {
    num: "04",
    enTitle: "Live Mobile Viewing Anywhere",
    bnTitle: "যেকোনো স্থান থেকে মোবাইলে লাইভ",
    enDesc:
      "Connected to your Wi-Fi router, you can watch live footage, talk via Two-Way audio, and play back history from anywhere.",
    bnDesc:
      "রাউটারের সাথে যুক্ত করে ফোনে অ্যাপ সেটআপ করা হয়—যাতে ফরিদগঞ্জ, ঢাকা বা বিদেশ থেকেও লাইভ ও পুরনো ফুটেজ দেখা যায়।",
    enBadge: "STEP 04 • MOBILE APP",
    bnBadge: "ধাপ ০৪ • মোবাইল অ্যাপ",
  },
];

export function CameraWorkflow3D() {
  const { lang } = usePreferences();
  const isBn = lang === "bn";
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 8, y: -10 });

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [playing]);

  const current = steps[activeStep];

  return (
    <section className="border-b border-slate-800/80 bg-[#080d19] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="border-l-2 border-sky-500 pl-3 text-xs font-bold uppercase tracking-widest text-sky-400">
              {isBn ? "৩ডি সিস্টেম ওয়ার্কফ্লো" : "Interactive 3D System Workflow"}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {isBn
                ? "কীভাবে ক্যামেরা লাগানো হয় ও কাজ করে"
                : "How CCTV Installation & Recording Works"}
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              {isBn
                ? "ক্যামেরা মাউন্টিং থেকে শুরু করে ক্যাবলিং, DVR/NVR রেকর্ডিং এবং মোবাইলে লাইভ দেখার সম্পূর্ণ প্রক্রিয়া।"
                : "Step-by-step interactive 3D view from wall mounting and cabling to DVR/NVR storage and mobile access."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-500/60"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                {isBn ? "অ্যানিমেশন থামান" : "Pause Cycle"}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                {isBn ? "অ্যানিমেশন চালান" : "Play Cycle"}
              </>
            )}
          </button>
        </div>

        {/* 3D Stage + Step Selector */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive 3D Perspective Stage */}
          <div
            className="lg:col-span-7"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ x: 8 - ny * 10, y: -10 + nx * 14 });
            }}
            onMouseLeave={() => setTilt({ x: 8, y: -10 })}
          >
            <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#060a13] p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono text-[11px] font-bold tracking-wider text-sky-400">
                  {isBn ? current.bnBadge : current.enBadge}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  3D INTERACTIVE DIAGRAM
                </span>
              </div>

              {/* CSS 3D Perspective Container */}
              <div
                className="relative mx-auto mt-4 flex h-[300px] w-full items-center justify-center sm:h-[340px]"
                style={{ perspective: "1100px" }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-500 ease-out"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                >
                  {/* 3D Isometric Architectural Floor & Wall */}
                  <svg
                    viewBox="0 0 640 320"
                    className="h-full w-full"
                    role="img"
                    aria-label={isBn ? current.bnTitle : current.enTitle}
                  >
                    <defs>
                      <pattern id="isoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="rgba(148,163,184,0.12)"
                          strokeWidth="0.8"
                        />
                      </pattern>
                      <linearGradient id="fovCone" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.04" />
                      </linearGradient>
                    </defs>

                    {/* Base Architectural Plane */}
                    <rect x="12" y="12" width="616" height="296" rx="10" fill="url(#isoGrid)" stroke="#334155" strokeWidth="1.2" />

                    {/* 3D Wall Corner (Left) */}
                    <polygon points="36,42 156,24 156,190 36,210" fill="#0b1221" stroke="#38bdf8" strokeOpacity={activeStep === 0 ? "0.8" : "0.25"} strokeWidth="1.5" />
                    <text x="52" y="54" fill="#94a3b8" fontSize="10" fontWeight="700">WALL MOUNT</text>

                    {/* Mounted CCTV Camera */}
                    <g transform="translate(88, 92)">
                      <rect x="-12" y="8" width="10" height="20" rx="2" fill="#475569" />
                      <rect x="-4" y="13" width="22" height="8" rx="2" fill="#64748b" />
                      <g
                        style={{
                          transform: activeStep === 0 ? "rotate(-6deg)" : "rotate(0deg)",
                          transformOrigin: "20px 14px",
                          transition: "transform 0.6s ease",
                        }}
                      >
                        <rect x="14" y="2" width="44" height="24" rx="5" fill="#e2e8f0" stroke="#0ea5e9" strokeWidth={activeStep === 0 ? "2.5" : "1.2"} />
                        <circle cx="54" cy="14" r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
                        <circle cx="54" cy="14" r="2.2" fill="#10b981" />
                      </g>
                      {/* Animated FOV Cone */}
                      <polygon
                        points="58,14 235,-38 235,96"
                        fill="url(#fovCone)"
                        opacity={activeStep === 0 ? "0.95" : "0.35"}
                      />
                    </g>

                    {/* Step 2: Protected Conduit Cable + Balun/Adapter */}
                    <path
                      d="M 142 108 L 235 108 L 235 208 L 320 208"
                      fill="none"
                      stroke={activeStep >= 1 ? "#0ea5e9" : "#475569"}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {activeStep >= 1 && (
                      <path
                        d="M 142 108 L 235 108 L 235 208 L 320 208"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3.5"
                        strokeDasharray="10 14"
                      >
                        <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.1s" repeatCount="indefinite" />
                      </path>
                    )}
                    {/* Balun & Power Adapter Node */}
                    <rect x="206" y="146" width="58" height="30" rx="5" fill="#111a2e" stroke={activeStep === 1 ? "#10b981" : "#475569"} strokeWidth="1.8" />
                    <text x="235" y="165" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="700">BALUN+12V</text>

                    {/* Step 3: 3D DVR / NVR Storage Unit */}
                    <g transform="translate(320, 174)">
                      {/* 3D Top Face */}
                      <polygon points="0,0 116,-14 140,8 24,22" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                      {/* 3D Front Face */}
                      <rect x="0" y="22" width="116" height="44" rx="4" fill="#0b1221" stroke={activeStep === 2 ? "#10b981" : "#38bdf8"} strokeWidth={activeStep === 2 ? "2.4" : "1.4"} />
                      <text x="58" y="42" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">DVR / NVR</text>
                      <text x="58" y="56" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="600">500GB HDD • 24/7</text>
                      {/* Blinking HDD LED */}
                      <circle cx="16" cy="34" r="3" fill="#10b981">
                        <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
                      </circle>
                    </g>

                    {/* 2-Way Audio Wave Rings on Step 3 */}
                    {activeStep === 2 && (
                      <g transform="translate(378, 150)">
                        <circle cx="0" cy="0" r="14" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.8">
                          <animate attributeName="r" from="10" to="34" dur="1.4s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.9" to="0" dur="1.4s" repeatCount="indefinite" />
                        </circle>
                        <text x="0" y="-22" textAnchor="middle" fill="#34d399" fontSize="9.5" fontWeight="700">2-WAY AUDIO</text>
                      </g>
                    )}

                    {/* Step 4: Router Uplink -> Mobile App */}
                    <path
                      d="M 436 206 L 516 206 L 516 146"
                      fill="none"
                      stroke={activeStep === 3 ? "#10b981" : "#475569"}
                      strokeWidth="2.5"
                      strokeDasharray="6 6"
                    >
                      {activeStep === 3 && (
                        <animate attributeName="stroke-dashoffset" from="24" to="0" dur="0.9s" repeatCount="indefinite" />
                      )}
                    </path>

                    {/* 3D Floating Smartphone */}
                    <g transform="translate(476, 48)">
                      <rect
                        x="0"
                        y="0"
                        width="88"
                        height="146"
                        rx="12"
                        fill="#0b1221"
                        stroke={activeStep === 3 ? "#10b981" : "#475569"}
                        strokeWidth={activeStep === 3 ? "2.5" : "1.5"}
                      />
                      <rect x="8" y="14" width="72" height="114" rx="6" fill="#060a13" stroke="#1e293b" strokeWidth="1" />
                      {/* 4-Camera Live Grid inside Phone */}
                      <rect x="13" y="22" width="29" height="24" rx="2" fill="#0ea5e9" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="0.8" />
                      <rect x="46" y="22" width="29" height="24" rx="2" fill="#10b981" fillOpacity="0.28" stroke="#34d399" strokeWidth="0.8" />
                      <rect x="13" y="50" width="29" height="24" rx="2" fill="#0ea5e9" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="0.8" />
                      <rect x="46" y="50" width="29" height="24" rx="2" fill="#0ea5e9" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="0.8" />
                      <text x="44" y="96" textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">LIVE VIEW</text>
                      <text x="44" y="110" textAnchor="middle" fill="#94a3b8" fontSize="7.5">PLAYBACK</text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Interactive Step Cards */}
          <div className="space-y-3 lg:col-span-5">
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => {
                    setActiveStep(idx);
                    setPlaying(false);
                  }}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isActive
                      ? "border-sky-500 bg-[#0b1221] shadow-md"
                      : "border-slate-800 bg-[#060a13] opacity-80 hover:border-slate-700 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-sky-400">
                      {step.num}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? "bg-emerald-400" : "bg-slate-600"
                      }`}
                    />
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
                    {isBn ? step.bnTitle : step.enTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {isBn ? step.bnDesc : step.enDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
