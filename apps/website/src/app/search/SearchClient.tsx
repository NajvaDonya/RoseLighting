"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { apiProductToShowroom } from "@/data/adapters";
import { products as showroomProducts } from "@/data/showroom";
import type { ShowroomProduct } from "@/data/types";

export function SearchClient() {
  const router = useRouter();
  const params = useSearchParams();
  const initialQ = params.get("q") ?? "";
  const [q, setQ] = useState(initialQ);
  const [results, setResults] = useState<ShowroomProduct[]>([]);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const query = initialQ.trim();
    if (!query) {
      setResults([]);
      setError("");
      return;
    }
    startTransition(async () => {
      setError("");
      try {
        const { api } = await import("@/lib/api");
        const res = await api.searchProducts(query);
        if (res.data?.length) {
          setResults(res.data.map((p) => apiProductToShowroom(p)));
          return;
        }
      } catch {
        // fall through to mock
      }
      const mock = showroomProducts.filter(
        (p) =>
          p.name.includes(query) ||
          p.slug.includes(query) ||
          p.collectionSlug.includes(query),
      );
      setResults(mock);
      if (!mock.length) setError("نتیجه‌ای یافت نشد.");
    });
  }, [initialQ]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = q.trim();
    router.push(next ? `/search?q=${encodeURIComponent(next)}` : "/search");
  }

  return (
    <div className="mt-10 space-y-10">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="مثلاً لوستر برنجی…"
          className="w-full rounded-full border border-line bg-paper px-6 py-4 text-body-sm outline-none focus:border-gold"
        />
        <button
          type="submit"
          className="rounded-full px-8 py-4 text-body-sm text-canvas shadow-luxe"
          style={{ background: "var(--color-brand-gradient)" }}
        >
          جستجو
        </button>
      </form>

      {pending ? <p className="text-body-sm text-mist">در حال جستجو…</p> : null}
      {error ? <p className="text-body-sm text-mist">{error}</p> : null}
      {!pending && initialQ && results.length ? <ProductGrid products={results} /> : null}
    </div>
  );
}
