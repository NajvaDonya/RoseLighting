import { chromium } from "@playwright/test";

const BASE = process.env.VERIFY_BASE ?? "http://localhost:3495";
const results = [];

function pass(name, detail = "") {
  results.push({ ok: true, name, detail });
  console.log(`PASS  ${name}${detail ? " — " + detail : ""}`);
}
function fail(name, detail = "") {
  results.push({ ok: false, name, detail });
  console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`);
}

const browser = await chromium.launch();

// ── Desktop home + sticky nav ──────────────────────────────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  const res = await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1800);

  if (res?.status() === 200) pass("home desktop loads", `status ${res.status()}`);
  else fail("home desktop loads", `status ${res?.status()}`);

  const sections = [
    "ROSE LIGHTING — MILANO EDIT",
    "SIGNATURE PIECES",
    "COLLECTIONS",
    "INTERIOR INSPIRATION",
    "OUR STORY",
    "CLIENTS",
    "@ROSELIGHTING",
    "VISIT THE SHOWROOM",
  ];
  for (const label of sections) {
    const visible = await page.getByText(label, { exact: true }).first().isVisible();
    if (visible) pass(`home section: ${label}`);
    else fail(`home section: ${label}`);
  }

  // Sticky nav: transparent at top → condensed after scroll
  const headerAtTop = await page.evaluate(() => {
    const h = document.querySelector("header");
    return {
      classes: h?.className ?? "",
      padding: getComputedStyle(h?.firstElementChild).paddingTop,
    };
  });
  const transparent =
    headerAtTop.classes.includes("bg-transparent") ||
    headerAtTop.classes.includes("border-transparent");
  if (transparent) pass("sticky nav transparent at top");
  else fail("sticky nav transparent at top", headerAtTop.classes);

  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(900);
  const headerScrolled = await page.evaluate(() => {
    const h = document.querySelector("header");
    return {
      classes: h?.className ?? "",
      padding: getComputedStyle(h?.firstElementChild).paddingTop,
    };
  });
  const condensed =
    headerScrolled.classes.includes("backdrop-blur") ||
    headerScrolled.classes.includes("bg-canvas");
  if (condensed) pass("sticky nav condensed on scroll", headerScrolled.padding);
  else fail("sticky nav condensed on scroll", headerScrolled.classes);

  // GSAP pin spacer present (collections rail)
  const pin = await page.evaluate(() => !!document.querySelector(".pin-spacer"));
  if (pin) pass("GSAP collections rail pin active");
  else fail("GSAP collections rail pin active");

  // Lenis active
  const lenis = await page.evaluate(() =>
    document.documentElement.classList.contains("lenis"),
  );
  if (lenis) pass("Lenis smooth scroll active");
  else fail("Lenis smooth scroll active");

  // Placeholders are real images (Next may serve them via /_next/image).
  // Lazy images below the fold may still report naturalWidth 0 — count loaded ones.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const imgCheck = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll("img")];
    const luxe = imgs.filter((img) => {
      const src = img.currentSrc || img.src || "";
      return src.includes("/placeholders/") || src.includes("%2Fplaceholders%2F");
    });
    const loaded = luxe.filter((img) => img.naturalWidth > 40);
    return {
      total: imgs.length,
      placeholders: luxe.length,
      loaded: loaded.length,
    };
  });
  if (imgCheck.placeholders >= 10 && imgCheck.loaded >= 8) {
    pass(
      "premium placeholders render",
      `${imgCheck.loaded}/${imgCheck.placeholders} loaded`,
    );
  } else {
    fail("premium placeholders render", JSON.stringify(imgCheck));
  }

  // Product card hover zoom class present
  const hoverZoom = await page.evaluate(() =>
    !!document.querySelector(".group img, .group [class*='group-hover:scale']") ||
    !!document.querySelector('[class*="group-hover:scale"]'),
  );
  if (hoverZoom) pass("product/image hover zoom classes present");
  else fail("product/image hover zoom classes present");

  if (errors.length === 0) pass("home desktop no runtime errors");
  else fail("home desktop no runtime errors", errors.slice(0, 3).join(" | "));

  await page.close();
}

// ── Collections listing ────────────────────────────────────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const res = await page.goto(BASE + "/collections", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);

  if (res?.status() === 200) pass("collections listing loads");
  else fail("collections listing loads", `status ${res?.status()}`);

  const filterLabels = ["مجموعه", "سبک", "مبدأ", "بازه قیمت"];
  for (const label of filterLabels) {
    const visible = await page.getByText(label, { exact: true }).first().isVisible().catch(() => false);
    if (visible) pass(`filter group: ${label}`);
    else fail(`filter group: ${label}`);
  }

  const productLinks = await page.locator('a[href^="/products/"]').count();
  if (productLinks >= 6) pass("collections grid shows products", `${productLinks} links`);
  else fail("collections grid shows products", `${productLinks} links`);

  // Client-side filter: click a style chip if available
  const styleChip = page.getByRole("button", { name: "مدرن" }).first();
  if (await styleChip.count()) {
    await styleChip.click();
    await page.waitForTimeout(600);
    const after = await page.locator('a[href^="/products/"]').count();
    if (after > 0 && after <= productLinks) pass("client-side style filter works", `${after} visible`);
    else fail("client-side style filter works", `${after} visible`);
  } else {
    fail("client-side style filter works", "no مدرن chip");
  }

  await page.close();
}

// ── Mobile home + collections ──────────────────────────────────────────────
{
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);

  const heroVisible = await page.getByRole("heading", { level: 1 }).first().isVisible();
  if (heroVisible) pass("mobile home hero visible");
  else fail("mobile home hero visible");

  // No GSAP pin on mobile
  const pin = await page.evaluate(() => !!document.querySelector(".pin-spacer"));
  if (!pin) pass("mobile collections rail not pinned");
  else fail("mobile collections rail not pinned");

  const menuBtn = page.locator('header button[aria-label*="منو"]').first();
  if (await menuBtn.count()) {
    await menuBtn.click();
    await page.waitForTimeout(700);
    const open = await page.evaluate(() => {
      // Prefer the mobile panel (md:hidden); the desktop nav stays in the DOM at height 0.
      const links = [...document.querySelectorAll('header nav a[href="/collections"]')];
      return links.some((link) => link.getBoundingClientRect().height > 0);
    });
    if (open) pass("mobile nav menu opens");
    else fail("mobile nav menu opens", "collections link not visible after toggle");
  } else {
    fail("mobile nav menu opens", "no menu button");
  }

  await page.goto(BASE + "/collections", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1200);
  const cards = await page.locator('a[href^="/products/"]').count();
  if (cards >= 4) pass("mobile collections grid", `${cards} products`);
  else fail("mobile collections grid", `${cards} products`);

  await page.close();
}

// ── Reduced motion ─────────────────────────────────────────────────────────
{
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);

  const state = await page.evaluate(() => ({
    lenis: document.documentElement.classList.contains("lenis"),
    pin: !!document.querySelector(".pin-spacer"),
  }));
  if (!state.lenis) pass("reduced-motion disables Lenis");
  else fail("reduced-motion disables Lenis");
  if (!state.pin) pass("reduced-motion disables GSAP pin");
  else fail("reduced-motion disables GSAP pin");

  await page.close();
}

// ── Placeholder → real image swap (layout unchanged) ───────────────────────
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(BASE + "/collections", { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1200);

  const before = await page.evaluate(() => {
    const card = document.querySelector('a[href^="/products/"]');
    const imgWrap = card?.querySelector(".relative, [class*='aspect']") ?? card?.firstElementChild;
    const rect = imgWrap.getBoundingClientRect();
    const img = card.querySelector("img");
    return {
      w: Math.round(rect.width),
      h: Math.round(rect.height),
      src: img?.currentSrc || img?.src || "",
    };
  });

  // Swap the first product image src to a different placeholder (simulates real photo)
  await page.evaluate(() => {
    const img = document.querySelector('a[href^="/products/"] img');
    if (img) {
      img.src = "/placeholders/inspiration-01.webp";
      img.srcset = "";
    }
  });
  await page.waitForTimeout(800);

  const after = await page.evaluate(() => {
    const card = document.querySelector('a[href^="/products/"]');
    const imgWrap = card?.querySelector(".relative, [class*='aspect']") ?? card?.firstElementChild;
    const rect = imgWrap.getBoundingClientRect();
    const img = card.querySelector("img");
    return {
      w: Math.round(rect.width),
      h: Math.round(rect.height),
      src: img?.currentSrc || img?.src || "",
    };
  });

  if (before.w === after.w && before.h === after.h && before.src !== after.src) {
    pass(
      "image swap keeps layout",
      `${before.w}x${before.h} → same after src change`,
    );
  } else {
    fail("image swap keeps layout", JSON.stringify({ before, after }));
  }

  await page.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok);
console.log("\n────────────────────────────");
console.log(`Verified ${results.length} checks · ${failed.length} failed`);
if (failed.length) {
  process.exitCode = 1;
}
