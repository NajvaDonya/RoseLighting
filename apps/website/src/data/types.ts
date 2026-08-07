import type { FocalPoint } from "@/components/ui/LuxeImage";
import type { Money, ProductSummary } from "@/lib/api";

/**
 * Every visual asset carries its own alt text and focal point so a real
 * photograph can replace a placeholder without touching any layout.
 */
export type ShowroomImage = {
  src: string;
  alt: string;
  focalPoint?: FocalPoint;
};

export type ShowroomProduct = ProductSummary & {
  image: ShowroomImage;
  price: Money;
  collectionSlug: string;
  style: string;
  origin: string;
  material: string;
  description: string;
  badge?: string;
};

export type ShowroomCollection = {
  slug: string;
  title: string;
  latin: string;
  description: string;
  image: ShowroomImage;
};

export type InspirationEntry = {
  id: string;
  title: string;
  caption: string;
  image: ShowroomImage;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export type SocialPost = {
  id: string;
  handle: string;
  image: ShowroomImage;
};

export type FilterOption = { value: string; label: string };
