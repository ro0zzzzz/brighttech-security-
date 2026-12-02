import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { siteConfig } from "@/lib/site-config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bangla = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Bright Tech & Security | CCTV Camera & Security Solutions in Faridganj, Chandpur",
    template: "%s | Bright Tech & Security",
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    siteName: siteConfig.name,
    title: "Bright Tech & Security | CCTV Surveillance & Security Solutions",
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bright Tech & Security — Faridganj, Chandpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bright Tech & Security | Faridganj, Chandpur",
    description: siteConfig.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gridkalindia Bazar, Abdur Rashid Super Market",
      addressLocality: siteConfig.location.upazila,
      addressRegion: siteConfig.location.district,
      addressCountry: "BD",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Faridganj" },
      { "@type": "AdministrativeArea", name: "Chandpur" },
    ],
  };

  return (
    <html lang="bn" data-theme="light" suppressHydrationWarning className={`${jakarta.variable} ${bangla.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <PreferencesProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
