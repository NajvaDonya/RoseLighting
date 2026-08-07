"use client";

import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ProductCard } from "./ProductCard";
import type { ShowroomProduct } from "@/data/types";

export type ProductGridProps = {
  products: ShowroomProduct[];
  emptyMessage?: string;
  columns?: 2 | 3;
};

export function ProductGrid({
  products,
  emptyMessage = "محصولی با این فیلترها یافت نشد.",
  columns = 3,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border-y border-line py-24 text-center">
        <p className="text-body text-mist">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <RevealGroup
      className={`grid gap-x-8 gap-y-16 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {products.map((product, index) => (
        <RevealItem key={product.id}>
          <ProductCard product={product} priority={index < 3} />
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
