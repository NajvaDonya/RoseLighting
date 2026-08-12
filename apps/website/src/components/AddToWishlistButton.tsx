"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { getOrCreateGuestKey } from "@/lib/guest-cart";

export function AddToWishlistButton({ productId }: { productId?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleAdd() {
    if (!productId) return;
    setStatus("loading");
    setMessage("");
    try {
      const token = localStorage.getItem("rcp_access_token");
      const guestKey = token ? null : getOrCreateGuestKey();
      await api.addWishlistItem({ token, guestKey }, productId);
      setStatus("ok");
      setMessage("به علاقه‌مندی‌ها اضافه شد.");
    } catch {
      setStatus("error");
      setMessage("افزودن به علاقه‌مندی‌ها ناموفق بود.");
    }
  }

  if (!productId) return null;

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleAdd}
        disabled={status === "loading"}
        className="w-full rounded-full border border-line-strong px-9 py-4 text-body-sm text-ink transition hover:border-gold disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "در حال افزودن…" : "افزودن به علاقه‌مندی‌ها"}
      </button>
      {message ? (
        <p className={`text-body-sm ${status === "ok" ? "text-gold-deep" : "text-mist"}`}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
