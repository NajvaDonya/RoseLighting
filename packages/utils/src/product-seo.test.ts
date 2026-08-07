import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateProductDescriptionFa, generateProductSlug } from "./product-seo";

describe("product seo", () => {
  it("builds category-first slugs with English keywords", () => {
    assert.equal(
      generateProductSlug({
        nameFa: "لوستر مدرن برنجی ۱۲۰ سانتی",
        categorySlug: "chandelier-centi",
        categoryLabel: "لوستر · سانتی",
        origin: "IMPORTED",
        urlKeywords: "modern-brass-120",
      }),
      "chandelier-centi-modern-brass-120",
    );
  });

  it("uses sku as the slug suffix when url keywords are blank", () => {
    assert.equal(
      generateProductSlug({
        nameFa: "دیوارکوب خطی",
        categorySlug: "wall-light",
        categoryLabel: "دیوارکوب",
        origin: "DOMESTIC",
        urlKeywords: " ",
        sku: "WL-200",
      }),
      "wall-light-wl-200",
    );
  });

  it("keeps the description keyword-first and suitable for meta snippets", () => {
    const description = generateProductDescriptionFa({
      nameFa: "لوستر مدرن برنجی ۱۲۰ سانتی",
      categorySlug: "chandelier-centi",
      categoryLabel: "لوستر · سانتی",
      origin: "IMPORTED",
      priceMinor: 12000000,
    });

    assert.match(description, /^خرید لوستر مدرن برنجی ۱۲۰ سانتی/);
    assert.match(description, /سانتی لوستر وارداتی/);
    assert.ok(description.slice(0, 160).includes("Rose Lighting"));
  });
});
