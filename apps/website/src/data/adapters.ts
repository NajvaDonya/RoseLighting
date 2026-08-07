import type { ProductDetail, ProductSummary } from "@/lib/api";
import { collections, fallbackProductImage, products } from "./showroom";
import type { ShowroomProduct } from "./types";

export function findShowroomProduct(slug: string): ShowroomProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function showroomProductsByCollection(collectionSlug: string): ShowroomProduct[] {
  return products.filter((product) => product.collectionSlug === collectionSlug);
}

/**
 * Lifts a lean API summary into the richer shape the card components render, so
 * one grid can present both API and mock records. Missing copy stays empty
 * rather than invented, and a placeholder keeps the layout from collapsing.
 */
export function apiProductToShowroom(
  product: ProductSummary,
  collectionSlug = "",
): ShowroomProduct {
  return {
    ...product,
    image: product.imageUrl
      ? {
          src: product.imageUrl,
          alt: product.name,
          focalPoint: fallbackProductImage.focalPoint,
        }
      : fallbackProductImage,
    collectionSlug,
    style: product.attributes?.style ?? "",
    origin: product.attributes?.origin ?? "",
    material: product.attributes?.family ?? "",
    description: "",
  };
}

/**
 * Presents a mock product through the exact shape the API returns, so pages can
 * render real and mock records through one code path. Variants stay empty
 * because only the backend can issue purchasable SKUs.
 */
export function showroomProductToDetail(product: ShowroomProduct): ProductDetail {
  const collection = collections.find((entry) => entry.slug === product.collectionSlug);

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    imageUrl: product.image.src,
    attributes: product.attributes,
    description: product.description,
    category: collection ? { slug: collection.slug, name: collection.title } : undefined,
    variants: [],
  };
}
