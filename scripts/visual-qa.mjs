import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://127.0.0.1:3099";
const SCREENSHOT_DIR = path.resolve("reports/screenshots");
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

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

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 812 },
];

const screenshotRoutes = new Set(["/", "/cctv-camera-solutions", "/our-work", "/faq", "/contact"]);
const axeRoutes = new Set(["/", "/cctv-camera-solutions", "/our-work", "/faq", "/contact"]);

function slugName(route) {
  return route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
}

const results = {
  timestamp: new Date().toISOString(),
  baseUrl: BASE_URL,
  routeChecks: [],
  axeChecks: [],
  interactiveChecks: {},
};

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

try {
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();

    for (const route of routes) {
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      const onConsole = (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      };
      const onPageError = (err) => pageErrors.push(err.message);
      const onRequestFailed = (req) =>
        failedRequests.push(`${req.url()} (${req.failure()?.errorText || "failed"})`);

      page.on("console", onConsole);
      page.on("pageerror", onPageError);
      page.on("requestfailed", onRequestFailed);

      const resp = await page.goto(`${BASE_URL}${route}`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const domAudit = await page.evaluate(() => {
        const overflowX =
          document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const h1Count = document.querySelectorAll("h1").length;
        const headerVisible = Boolean(document.querySelector("header")?.getBoundingClientRect().height);
        const footerVisible = Boolean(document.querySelector("footer")?.getBoundingClientRect().height);
        const brokenImages = Array.from(document.querySelectorAll("img")).filter(
          (img) => !img.complete || img.naturalWidth === 0
        ).length;
        const imgsWithoutAlt = Array.from(document.querySelectorAll("img")).filter(
          (img) => !img.hasAttribute("alt")
        ).length;
        const fontFamily = getComputedStyle(document.body).fontFamily;
        return {
          overflowX,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
          h1Count,
          headerVisible,
          footerVisible,
          brokenImages,
          imgsWithoutAlt,
          fontFamily,
        };
      });

      if (screenshotRoutes.has(route)) {
        const fileName = `${slugName(route)}-${vp.name}.png`;
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, fileName),
          fullPage: vp.name === "desktop" && route === "/",
        });
      }

      if (vp.name === "desktop" && axeRoutes.has(route)) {
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        results.axeChecks.push({
          route,
          violationCount: axe.violations.length,
          violations: axe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            nodes: v.nodes.length,
          })),
        });
      }

      results.routeChecks.push({
        route,
        viewport: vp.name,
        status: resp?.status() ?? 0,
        consoleErrors,
        pageErrors,
        failedRequests,
        ...domAudit,
      });

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("requestfailed", onRequestFailed);
    }

    await context.close();
  }

  // Interactive Check 1: Mobile Menu Toggle
  {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const mobileNavVisible = await page.getByLabel("Mobile Navigation").isVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    results.interactiveChecks.mobileMenuToggle = mobileNavVisible;
    await ctx.close();
  }

  // Interactive Check 2: Desktop Services Dropdown
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Services" }).click();
    const dropdownVisible = await page
      .getByRole("link", { name: "IP Camera Solutions" })
      .first()
      .isVisible();
    results.interactiveChecks.desktopServicesDropdown = dropdownVisible;
    await ctx.close();
  }

  // Interactive Check 3: Contact Form Validation & Submission
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/contact`, { waitUntil: "networkidle" });

    // Submit empty form -> expect alert
    await page.getByRole("button", { name: /Submit Inquiry/i }).click();
    const formAlert = page.locator('form [role="alert"]');
    const alertVisible = await formAlert.isVisible();
    const alertText = alertVisible ? await formAlert.textContent() : "";

    // Fill valid form -> expect status
    await page.fill("#name", "Visual QA Tester");
    await page.fill("#phone", "01700000000");
    await page.fill("#area", "Faridganj");
    await page.fill("#message", "Testing contact form validation and submission via Playwright.");
    await page.getByRole("button", { name: /Submit Inquiry/i }).click();
    const formStatus = page.locator('form [role="status"]');
    await formStatus.waitFor({ state: "visible", timeout: 5000 });
    const statusText = await formStatus.textContent();

    results.interactiveChecks.contactForm = {
      invalidAlertShown: alertVisible,
      alertText: alertText?.trim(),
      validStatusShown: Boolean(statusText),
      statusText: statusText?.trim(),
    };
    await ctx.close();
  }

  // Interactive Check 4: Default Bangla + Day Mode, switch to EN & Night Mode + Axe Check
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const defaultTheme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    const defaultLang = await page.evaluate(() => document.documentElement.lang);
    const h1Bn = await page.locator("h1").textContent();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "home-day-bn.png") });
    await page.getByRole("button", { name: "Switch to English" }).click();
    const h1En = await page.locator("h1").textContent();
    await page.getByRole("button", { name: "Switch to Night Mode" }).click();
    const nightTheme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    const nightAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    results.interactiveChecks.langAndDayMode = {
      defaultTheme,
      defaultLang,
      defaultIsBangla: Boolean(h1Bn && /সিসিটিভি/.test(h1Bn)),
      switchedToEnglish: Boolean(h1En && /Precision CCTV/.test(h1En)),
      nightTheme,
      nightModeAxeViolations: nightAxe.violations.length,
    };
    await ctx.close();
  }
} finally {
  await browser.close();
}

fs.writeFileSync("reports/visual-qa-results.json", JSON.stringify(results, null, 2));
console.log("Visual QA completed. Total route+viewport checks:", results.routeChecks.length);
console.log("Overflow issues:", results.routeChecks.filter((r) => r.overflowX).length);
console.log("Console errors:", results.routeChecks.filter((r) => r.consoleErrors.length > 0).length);
console.log("Axe violations total:", results.axeChecks.reduce((acc, a) => acc + a.violationCount, 0));
console.log("Interactive checks:", JSON.stringify(results.interactiveChecks));
