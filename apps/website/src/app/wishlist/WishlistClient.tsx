"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, formatMoney } from "@/lib/api";
import { getOrCreateGuestKey } from "@/lib/guest-cart";

type WishlistItem = {
  id: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl?: string | null;
  price: { amountMinor: number; currency: string };
  variantId?: string | null;
};

export function WishlistClient() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("rcp_access_token");
      const guestKey = token ? null : getOrCreateGuestKey();
      const res = await api.getWishlist({ token, guestKey });
      setItems(res.items ?? []);
    } catch {
      setError("بارگذاری علاقه‌مندی‌ها ناموفق بود.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function remove(productId: string) {
    setBusyId(productId);
    try {
      const token = localStorage.getItem("rcp_access_token");
      const guestKey = token ? null : getOrCreateGuestKey();
      const res = await api.removeWishlistItem({ token, guestKey }, productId);
      setItems((res.items as WishlistItem[]) ?? []);
    } catch {
      setError("حذف ناموفق بود.");
    } finally {
      setBusyId(null);
    }
  }

  async function moveToCart(item: WishlistItem) {
    if (!item.variantId) {
      setError("این محصول هنوز برای خرید آنلاین فعال نشده است.");
      return;
    }
    setBusyId(item.productId);
    try {
      const token = localStorage.getItem("rcp_access_token");
      const guestKey = token ? null : getOrCreateGuestKey();
      await api.addCartItem({ token, guestKey }, item.variantId, 1);
      await remove(item.productId);
    } catch {
      setError("افزودن به سبد ناموفق بود.");
      setBusyId(null);
    }
  }

  if (loading) return <p className="mt-10 text-body-sm text-mist">در حال بارگذاری…</p>;
  if (error) return <p className="mt-10 text-body-sm text-mist">{error}</p>;
  if (!items.length) {
    return (
      <div className="mt-12 border-y border-line py-16 text-center">
        <p className="text-body text-mist">هنوز محصولی ذخیره نشده است.</p>
        <Link href="/collections" className="mt-6 inline-block text-body-sm text-gold-deep">
          مشاهده مجموعه‌ها
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-12 divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href={`/products/${item.slug}`} className="text-display-3 text-ink hover:text-teal-600">
              {item.name}
            </Link>
            <p className="mt-2 text-body-sm text-mist">{formatMoney(item.price)}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busyId === item.productId}
              onClick={() => moveToCart(item)}
              className="rounded-full px-6 py-3 text-body-sm text-canvas"
              style={{ background: "var(--color-brand-gradient)" }}
            >
              افزودن به سبد
            </button>
            <button
              type="button"
              disabled={busyId === item.productId}
              onClick={() => remove(item.productId)}
              className="rounded-full border border-line px-6 py-3 text-body-sm text-ink"
            >
              حذف
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
