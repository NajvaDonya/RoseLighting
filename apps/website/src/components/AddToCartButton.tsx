"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { getOrCreateGuestKey, setGuestKey } from "@/lib/guest-cart";

export function AddToCartButton({ variantId }: { variantId?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleAdd() {
    if (!variantId) return;
    setStatus("loading");
    setMessage("");
    try {
      const token = localStorage.getItem("rcp_access_token");
      const guestKey = token ? null : getOrCreateGuestKey();
      const cart = await api.addCartItem({ token, guestKey }, variantId, 1);
      if (cart.guestKey) setGuestKey(cart.guestKey);
      setStatus("ok");
      setMessage("به سبد اضافه شد.");
    } catch {
      setStatus("error");
      setMessage("افزودن به سبد ناموفق بود.");
    }
  }

  // Showroom pieces have no purchasable SKU yet, so say so instead of offering
  // a button that looks live but cannot do anything.
  if (!variantId) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-full border border-line-strong px-9 py-4 text-body-sm text-mist sm:w-auto"
        >
          افزودن به سبد
        </button>
        <p className="max-w-sm text-body-sm leading-7 text-mist">
          این قطعه هنوز برای خرید آنلاین فعال نشده است؛ برای استعلام موجودی و قیمت با گالری تماس
          بگیرید.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleAdd}
        disabled={status === "loading"}
        className="w-full rounded-full px-9 py-4 text-body-sm font-medium text-canvas shadow-luxe transition-transform duration-700 ease-luxe hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
        style={{ background: "var(--color-brand-gradient)" }}
      >
        {status === "loading" ? "در حال افزودن…" : "افزودن به سبد"}
      </button>
      {message ? (
        <p className={`text-body-sm ${status === "ok" ? "text-gold-deep" : "text-mist"}`}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
