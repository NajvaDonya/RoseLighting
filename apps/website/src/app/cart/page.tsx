"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, formatMoney, type Cart } from "@/lib/api";
import { getGuestKey, getOrCreateGuestKey, setGuestKey } from "@/lib/guest-cart";

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("rcp_access_token");
    const guestKey = token ? null : getGuestKey() ?? getOrCreateGuestKey();
    api
      .getCart({ token, guestKey })
      .then((c) => {
        if (c.guestKey) setGuestKey(c.guestKey);
        setCart(c);
      })
      .catch(() => setError("بارگذاری سبد ناموفق بود."))
      .finally(() => setLoading(false));
  }, []);

  const token = typeof window !== "undefined" ? localStorage.getItem("rcp_access_token") : null;

  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-36 md:pt-44">
      <p className="eyebrow font-display">CART</p>
      <h1 className="mt-4 text-display-1 font-light text-ink">سبد خرید</h1>

      {loading ? <p className="mt-8 text-mist">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-mist">{error}</p> : null}

      {!loading && !error && cart ? (
        <div className="mt-10 space-y-6">
          {cart.items?.length ? (
            <ul className="space-y-4">
              {cart.items.map((item, idx) => (
                <li
                  key={`${item.variantId}-${idx}`}
                  className="flex items-center justify-between border-b border-line py-5"
                >
                  <div>
                    <p className="text-body text-ink">{item.productName ?? item.name ?? item.sku}</p>
                    <p className="mt-1 text-body-sm text-mist">تعداد: {item.quantity}</p>
                  </div>
                  <p className="text-body-sm text-ink">{formatMoney(item.lineTotal)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-mist">سبد شما خالی است.</p>
          )}
          <div className="flex items-center justify-between pt-4">
            <span className="text-mist">جمع جزء</span>
            <span className="text-display-3 font-medium text-ink">{formatMoney(cart.subtotal)}</span>
          </div>
          {token ? (
            <Link
              href="/checkout"
              className="inline-flex rounded-full px-9 py-4 text-body-sm font-medium text-canvas shadow-luxe transition-transform duration-700 ease-luxe hover:-translate-y-0.5"
              style={{ background: "var(--color-brand-gradient)" }}
            >
              ادامه تسویه
            </Link>
          ) : (
            <div className="space-y-2">
              <p className="text-body-sm text-mist">برای تسویه حساب وارد شوید.</p>
              <Link href="/account" className="inline-block text-gold-deep transition hover:text-ink">
                ورود به حساب
              </Link>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
