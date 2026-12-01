"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { usePreferences } from "@/components/PreferencesProvider";

interface ContactFormProps {
  defaultService?: string;
}

const serviceOptions = [
  "CCTV Camera Solutions",
  "IP Camera Solutions",
  "DVR and NVR Systems",
  "Two-Way Talk Cameras",
  "CCTV Installation Services",
  "Maintenance and Support",
  "Security System Consultation",
];

export function ContactForm({ defaultService = "Security System Consultation" }: ContactFormProps) {
  const { lang } = usePreferences();
  const isBn = lang === "bn";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Faridganj");
  const [service, setService] = useState(
    serviceOptions.includes(defaultService) ? defaultService : "Security System Consultation"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback(
        isBn
          ? "অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন।"
          : "Please enter your full name (অনুগ্রহ করে আপনার নাম লিখুন)."
      );
      return;
    }

    if (!/^[+\d\s-]{8,18}$/.test(phone.trim())) {
      setStatus("error");
      setFeedback(
        isBn
          ? "অনুগ্রহ করে সঠিক মোবাইল বা হোয়াটসঅ্যাপ নম্বর দিন।"
          : "Please enter a valid phone or WhatsApp number (সঠিক মোবাইল নম্বর দিন)."
      );
      return;
    }

    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback(
        isBn
          ? "অনুগ্রহ করে আপনার বাসা বা দোকানের প্রয়োজনীয়তা সংক্ষেপে লিখুন।"
          : "Please briefly describe your property or security requirement."
      );
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, area, service, message, website }),
      });

      const data = (await res.json()) as { ok: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message || "Unable to submit inquiry. Please try again.");
        return;
      }

      trackEvent("lead_form_submit", { service, area });
      setStatus("success");
      setFeedback(
        data.message ||
          "আপনার অনুরোধ সফলভাবে গ্রহণ করা হয়েছে। আমরা শীঘ্রই যোগাযোগ করব।"
      );
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        isBn ? "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করুন।" : "Network error occurred. Please try again."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-200">
            {isBn ? "আপনার নাম" : "Your Name"} <span className="text-sky-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={isBn ? "যেমন: মোঃ হাসান" : "e.g., Md. Hasan"}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#060a13] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-200">
            {isBn ? "মোবাইল / হোয়াটসঅ্যাপ নম্বর" : "Phone / WhatsApp Number"}{" "}
            <span className="text-sky-400">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#060a13] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="area" className="block text-sm font-medium text-slate-200">
            {isBn ? "এলাকা / ঠিকানা" : "Location / Area"}
          </label>
          <input
            id="area"
            name="area"
            type="text"
            maxLength={100}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Faridganj, Chandpur"
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#060a13] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-slate-200">
            {isBn ? "সেবার ধরন" : "Required Service"}
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#060a13] px-4 py-3 text-sm text-white focus:border-sky-500 focus:outline-none"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-200">
          {isBn ? "প্রয়োজনীয়তা ও বিস্তারিত" : "Property Details & Requirement"}{" "}
          <span className="text-sky-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          maxLength={1200}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="বাসা, দোকান, অফিস বা প্রতিষ্ঠানের জন্য কতটি ক্যামেরা বা কী ধরনের সাপোর্ট প্রয়োজন তা লিখুন..."
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-[#060a13] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "submitting"
          ? isBn
            ? "পাঠানো হচ্ছে..."
            : "Submitting..."
          : isBn
            ? "অনুরোধ পাঠান"
            : "Submit Inquiry"}
      </button>
    </form>
  );
}
