import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const BASE = process.env.SHOOT_BASE ?? "http://localhost:3100";
const OUT = process.env.SHOOT_OUT ?? "shots";
mkdirSync(OUT, { recursive: true });

const messages = [];

const GOTO = { waitUntil: "load", timeout: 60000 };

async function shootHome(page, tag) {
  await page.goto(`${BASE}/`, GOTO);
  await page.waitForTimeout(3500);
  await page.screenshot({ path: `${OUT}/${tag}-01-hero.png` });

  const sections = [
    ["02-featured", "SIGNATURE PIECES"],
    ["03-collections", "COLLECTIONS"],
    ["04-inspiration", "INTERIOR INSPIRATION"],
    ["05-story", "OUR STORY"],
    ["06-testimonials", "CLIENTS"],
    ["07-instagram", "@ROSELIGHTING"],
    ["08-cta", "VISIT THE SHOWROOM"],
  ];

  for (const [name, label] of sections) {
    const target = page.getByText(label, { exact: true }).first();
    await target.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `${OUT}/${tag}-${name}.png` });
  }

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/${tag}-09-footer.png` });
}

const browser = await chromium.launch();

// Desktop
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await desktop.newPage();
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") messages.push(`[${m.type()}] ${m.text()}`);
});
page.on("pageerror", (e) => messages.push(`[pageerror] ${e.message}`));

await shootHome(page, "desktop");

// Scrolled nav state
await page.goto(`${BASE}/`, GOTO);
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/nav-top.png`, clip: { x: 0, y: 0, width: 1440, height: 120 } });
await page.evaluate(() => window.scrollBy(0, 400));
await page.waitForTimeout(1200);
await page.screenshot({
  path: `${OUT}/nav-scrolled.png`,
  clip: { x: 0, y: 0, width: 1440, height: 120 },
});

// Collections
await page.goto(`${BASE}/collections`, GOTO);
await page.waitForTimeout(2200);
await page.screenshot({ path: `${OUT}/desktop-10-collections-top.png` });
await page.evaluate(() => window.scrollBy(0, 900));
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/desktop-11-collections-grid.png` });

// Horizontal overflow check
const overflow = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
messages.push(`[overflow desktop collections] ${JSON.stringify(overflow)}`);

// Mobile
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});
const mpage = await mobile.newPage();
await mpage.goto(`${BASE}/`, GOTO);
await mpage.waitForTimeout(2500);
await mpage.screenshot({ path: `${OUT}/mobile-01-hero.png` });
const mOverflow = await mpage.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
messages.push(`[overflow mobile home] ${JSON.stringify(mOverflow)}`);

await mpage.getByRole("button", { name: /باز کردن منو/ }).click();
await mpage.waitForTimeout(900);
await mpage.screenshot({ path: `${OUT}/mobile-02-menu.png` });

await mpage.goto(`${BASE}/collections`, GOTO);
await mpage.waitForTimeout(2200);
await mpage.screenshot({ path: `${OUT}/mobile-03-collections.png` });

// Reduced motion
const reduced = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
const rpage = await reduced.newPage();
await rpage.goto(`${BASE}/`, GOTO);
await rpage.waitForTimeout(2000);
await rpage.screenshot({ path: `${OUT}/reduced-01-hero.png` });
await rpage.evaluate(() => window.scrollBy(0, 1400));
await rpage.waitForTimeout(1200);
await rpage.screenshot({ path: `${OUT}/reduced-02-scrolled.png` });

console.log(messages.join("\n") || "no console messages");
await browser.close();
