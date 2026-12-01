import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/cctv-camera-solutions",
    "/ip-camera-solutions",
    "/dvr-and-nvr-systems",
    "/two-way-talk-cameras",
    "/cctv-installation-services",
    "/maintenance-and-support",
    "/our-work",
    "/faq",
    "/contact",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.includes("contact") || route.includes("cctv") ? 0.9 : 0.8,
  }));
}
