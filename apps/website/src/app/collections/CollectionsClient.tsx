"use client";

import { useMemo, useState } from "react";
import { ProductFilters, type FilterGroup } from "@/components/product/ProductFilters";
import { ProductGrid } from "@/components/product/ProductGrid";
import {
  collectionFilters,
  matchesPriceBand,
  originFilters,
  priceFilters,
  products,
  styleFilters,
} from "@/data/showroom";

type FilterState = {
  collection: string;
  style: string;
  origin: string;
  price: string;
};

const initialState: FilterState = {
  collection: "all",
  style: "all",
  origin: "all",
  price: "all",
};

export function CollectionsClient({ initialCollection = "all" }: { initialCollection?: string }) {
  const [filters, setFilters] = useState<FilterState>({
    ...initialState,
    collection: initialCollection,
  });

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        if (filters.collection !== "all" && product.collectionSlug !== filters.collection) {
          return false;
        }
        if (filters.style !== "all" && product.style !== filters.style) return false;
        if (filters.origin !== "all" && product.origin !== filters.origin) return false;
        return matchesPriceBand(product.price.amountMinor, filters.price);
      }),
    [filters],
  );

  const groups: FilterGroup[] = [
    { id: "collection", label: "مجموعه", options: collectionFilters, value: filters.collection },
    { id: "style", label: "سبک", options: styleFilters, value: filters.style },
    { id: "origin", label: "مبدأ", options: originFilters, value: filters.origin },
    { id: "price", label: "بازه قیمت", options: priceFilters, value: filters.price },
  ];

  return (
    <>
      <ProductFilters
        groups={groups}
        resultCount={visibleProducts.length}
        onChange={(groupId, value) =>
          setFilters((current) => ({ ...current, [groupId]: value }))
        }
        onReset={() => setFilters(initialState)}
      />

      <div className="mt-16">
        <ProductGrid products={visibleProducts} />
      </div>
    </>
  );
}
