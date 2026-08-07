import { toSlug } from "./slug";

export type ProductSeoOrigin = "IMPORTED" | "DOMESTIC";

export type ProductSeoInput = {
  nameFa: string;
  categorySlug: string;
  categoryLabel?: string;
  origin: ProductSeoOrigin;
  urlKeywords?: string;
  sku?: string;
  priceMinor?: number;
};

const ORIGIN_FA: Record<ProductSeoOrigin, string> = {
  IMPORTED: "وارداتی",
  DOMESTIC: "داخلی",
};

export function generateProductSlug(input: ProductSeoInput): string {
  const categorySlug = toSlug(input.categorySlug);
  const suffix = input.urlKeywords?.trim() || input.sku?.trim();
  if (!suffix) return categorySlug;
  return toSlug(`${categorySlug}-${suffix}`);
}

export function generateProductDescriptionFa(input: ProductSeoInput): string {
  const nameFa = input.nameFa.trim();
  const { family, style } = parseCategoryLabel(input.categoryLabel);
  const origin = ORIGIN_FA[input.origin];
  const categoryText = style === family ? family : `${style} ${family}`;
  const productContext = [categoryText, origin].filter(Boolean).join(" ");
  const opening = [`خرید ${nameFa}`, productContext].filter(Boolean).join(" — ");
  const base = `${opening}. مشاهده قیمت و موجودی و خرید آنلاین از Rose Lighting.`;
  const priceText =
    input.priceMinor && input.priceMinor > 0
      ? ` قیمت از ${formatPriceFa(input.priceMinor)} ریال.`
      : "";
  return `${base}${priceText}`;
}

function parseCategoryLabel(categoryLabel?: string): { family: string; style: string } {
  const parts = (categoryLabel ?? "")
    .split("·")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return { family: parts[0], style: parts[parts.length - 1] };
  }
  const fallback = parts[0] ?? "محصول روشنایی";
  return { family: fallback, style: fallback };
}

function formatPriceFa(amountMinor: number): string {
  return new Intl.NumberFormat("fa-IR").format(amountMinor);
}
