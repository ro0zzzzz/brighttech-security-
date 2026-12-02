import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR =
  "E:\\antigravity\\bright-tech-security\\client-assets\\Bright_Tech_Commercial_Production_Package\\05_OUTPUTS";
const TMP_DIR = path.join(OUT_DIR, "_tmp_commercial");
const timeline = JSON.parse(fs.readFileSync(path.join(TMP_DIR, "timeline.json"), "utf8"));

const browser = await chromium.launch({
  executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});

try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const item of timeline) {
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1920px;
    background: transparent;
    overflow: hidden;
    font-family: "Nirmala UI", "Kalpurush", sans-serif;
  }
  .wrap {
    position: absolute;
    left: 56px;
    right: 56px;
    bottom: 210px;
    display: flex;
    justify-content: center;
  }
  .pill {
    background: rgba(6, 10, 19, 0.88);
    border: 2px solid rgba(56, 189, 248, 0.55);
    border-radius: 20px;
    padding: 18px 28px;
    color: #f8fafc;
    font-size: 38px;
    font-weight: 700;
    line-height: 1.42;
    text-align: center;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  }
</style>
</head>
<body>
  <div class="wrap">
    <div class="pill">${item.caption}</div>
  </div>
</body>
</html>`;
    await page.setContent(html, { waitUntil: "load" });
    await page.screenshot({
      path: path.join(TMP_DIR, `sub_${String(item.index).padStart(2, "0")}.png`),
      omitBackground: true,
    });
  }
  console.log(`Rendered ${timeline.length} Bengali caption PNGs.`);
} finally {
  await browser.close();
}
