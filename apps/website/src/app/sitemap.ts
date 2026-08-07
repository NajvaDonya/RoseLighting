import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/** Stub sitemap for products/categories until live catalog is preferred at build time. */
const STUB_CATEGORIES = ["chandelier", "wall-lights", "table-lamps", "pendant"];
const STUB_PRODUCTS = [
  "modern-brass-chandelier-120",
  "opal-pendant-noir",
  "linear-wall-sconce",
  "crystal-table-lamp",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/cart"), lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: absoluteUrl("/checkout"), lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: absoluteUrl("/account"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ...STUB_CATEGORIES.map((slug) => ({
      url: absoluteUrl(`/categories/${slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...STUB_PRODUCTS.map((slug) => ({
      url: absoluteUrl(`/products/${slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
