"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { api } from "@/lib/api";

export default function CheckoutPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const token = localStorage.getItem("rcp_access_token");
    if (!token) {
      setError("برای تسویه حساب وارد شوید.");
      setLoading(false);
      return;
    }

    try {
      const order = await api.checkout(token, {
        fullName: String(form.get("fullName") ?? ""),
        line1: String(form.get("line1") ?? ""),
        city: String(form.get("city") ?? ""),
        postalCode: String(form.get("postalCode") ?? ""),
        phone: String(form.get("phone") ?? ""),
      });
      router.push(`/orders/${order.id}`);
    } catch {
      setError("ثبت سفارش ناموفق بود.");
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-6 pb-24 pt-36 md:pt-44">
      <p className="eyebrow font-display">CHECKOUT</p>
      <h1 className="mt-4 text-display-1 font-light text-ink">تسویه حساب</h1>
      <p className="mt-4 text-body text-mist">آدرس ارسال را وارد کنید تا سفارش ثبت شود.</p>

      <form onSubmit={onSubmit} className="mt-10 space-y-5">
        {(
          [
            ["fullName", "نام و نام خانوادگی"],
            ["phone", "تلفن"],
            ["line1", "آدرس"],
            ["city", "شهر"],
            ["postalCode", "کد پستی"],
          ] as const
        ).map(([name, label]) => (
          <label key={name} className="block space-y-2 text-sm">
            <span className="text-mist">{label}</span>
            <input
              name={name}
              required
              className="w-full rounded-card border border-line bg-white px-4 py-3 text-ink outline-none focus:border-teal-600"
            />
          </label>
        ))}

        {error ? <p className="text-sm text-mist">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full px-8 py-3.5 text-sm font-medium text-white shadow-luxe disabled:opacity-60"
          style={{ background: "var(--color-brand-gradient)" }}
        >
          {loading ? "در حال ثبت…" : "ثبت سفارش"}
        </button>
      </form>
    </div>
  );
}
