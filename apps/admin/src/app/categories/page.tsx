"use client";

import { useEffect, useState } from "react";
import { api, type Category } from "@/lib/api";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listCategories()
      .then((res) => setCategories(res.data ?? []))
      .catch(() => setError("بارگذاری دسته‌ها ناموفق بود."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold">دسته‌ها</h1>
      <p className="mt-1 text-sm text-muted">فهرست دسته‌بندی محصولات</p>

      {loading ? <p className="mt-8 text-sm text-muted">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-sm text-muted">{error}</p> : null}

      {!loading && !error ? (
        <ul className="mt-8 divide-y divide-line border border-line bg-white">
          {categories.length === 0 ? (
            <li className="px-4 py-6 text-sm text-muted">دسته‌ای یافت نشد.</li>
          ) : (
            categories.map((c) => (
              <li key={c.id} className="px-4 py-3 text-sm">
                <span>{c.name}</span>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
