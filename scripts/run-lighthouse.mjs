import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import fs from "node:fs";

const BASE_URL = "http://127.0.0.1:3099";
const routes = [
  "/",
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
const summary = [];

const chrome = await launch({
  chromePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
});

try {
  for (const route of routes) {
    const runnerResult = await lighthouse(`${BASE_URL}${route}`, {
      port: chrome.port,
      output: "json",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });

    const cats = runnerResult.lhr.categories;
    const audits = runnerResult.lhr.audits;
    summary.push({
      route,
      scores: {
        performance: Math.round((cats.performance?.score ?? 0) * 100),
        accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
        bestPractices: Math.round((cats["best-practices"]?.score ?? 0) * 100),
        seo: Math.round((cats.seo?.score ?? 0) * 100),
      },
      metrics: {
        fcp: audits["first-contentful-paint"]?.displayValue || "N/A",
        lcp: audits["largest-contentful-paint"]?.displayValue || "N/A",
        cls: audits["cumulative-layout-shift"]?.displayValue || "N/A",
        tbt: audits["total-blocking-time"]?.displayValue || "N/A",
        speedIndex: audits["speed-index"]?.displayValue || "N/A",
      },
    });
  }
} finally {
  await chrome.kill();
}

fs.writeFileSync("reports/lighthouse-11routes.json", JSON.stringify(summary, null, 2));
console.log("11-route Lighthouse audit complete:");
for (const r of summary) {
  console.log(
    `${r.route} -> Perf:${r.scores.performance} A11y:${r.scores.accessibility} BP:${r.scores.bestPractices} SEO:${r.scores.seo} | LCP:${r.metrics.lcp} CLS:${r.metrics.cls}`
  );
}
