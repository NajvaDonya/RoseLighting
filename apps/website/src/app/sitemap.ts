import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { collections, products } from "@/data/showroom";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

async function fetchLiveCatalog(): Promise<{
  categories: string[];
  productSlugs: string[];
}> {
  try {
    const [categoriesRes, productsRes] = await Promise.all([
      fetch(`${API_URL}/categories`, { next: { revalidate: 3600 } }),
      fetch(`${API_URL}/products`, { next: { revalidate: 3600 } }),
    ]);
    if (!categoriesRes.ok || !productsRes.ok) throw new Error("catalog unavailable");
    const categoriesJson = (await categoriesRes.json()) as {
      data: Array<{ slug: string; children?: Array<{ slug: string }> }>;
    };
    const productsJson = (await productsRes.json()) as { data: Array<{ slug: string }> };
    const categories = categoriesJson.data.flatMap((c) => [
      c.slug,
      ...(c.children?.map((child) => child.slug) ?? []),
    ]);
    return {
      categories,
      productSlugs: productsJson.data.map((p) => p.slug),
    };
  } catch {
    return {
      categories: collections.map((c) => c.slug),
      productSlugs: products.map((p) => p.slug),
    };
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const { categories, productSlugs } = await fetchLiveCatalog();

  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/collections"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/search"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/wishlist"), lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    ...categories.map((slug) => ({
      url: absoluteUrl(`/categories/${slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...productSlugs.map((slug) => ({
      url: absoluteUrl(`/products/${slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
