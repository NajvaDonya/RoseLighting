"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { api, formatMoney, type Order } from "@/lib/api";

export default function OrderPage() {
  const params = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  const loadOrder = useCallback(async () => {
    const token = localStorage.getItem("rcp_access_token");
    if (!token) {
      setError("برای مشاهده سفارش وارد شوید.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await api.getOrder(token, params.id);
      setOrder(data);
    } catch {
      setError("بارگذاری سفارش ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    void loadOrder();
  }, [loadOrder]);

  async function handlePay() {
    const token = localStorage.getItem("rcp_access_token");
    if (!token || !order) return;
    setPaying(true);
    setError("");
    try {
      const updated = await api.completeSandboxPayment(token, order.id);
      setOrder(updated);
    } catch {
      setError("پرداخت آزمایشی ناموفق بود.");
    } finally {
      setPaying(false);
    }
  }

  const invoiceUrl =
    order?.status === "PAID" ? `/orders/${encodeURIComponent(order.id)}/invoice` : null;

  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-36 md:pt-44">
      <p className="eyebrow font-display">ORDER</p>
      <h1 className="mt-4 text-display-1 font-light text-ink">جزئیات سفارش</h1>

      {loading ? <p className="mt-8 text-mist">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-mist">{error}</p> : null}

      {order ? (
        <div className="mt-10 space-y-4 border-t border-line pt-8">
          <p className="text-sm text-mist">
            شناسه: <span dir="ltr">{order.id}</span>
          </p>
          {order.number ? <p className="text-mist">شماره: {order.number}</p> : null}
          <p className="text-ink">وضعیت: {order.status}</p>
          <p className="text-lg text-mist">مبلغ کل: {formatMoney(order.total)}</p>

          {order.status === "PLACED" ? (
            <button
              type="button"
              onClick={handlePay}
              disabled={paying}
              className="mt-4 rounded-full px-8 py-3.5 text-sm font-medium text-white shadow-luxe disabled:opacity-60"
              style={{ background: "var(--color-brand-gradient)" }}
            >
              {paying ? "در حال پرداخت…" : "پرداخت آزمایشی"}
            </button>
          ) : null}

          {invoiceUrl ? (
            <a
              href={invoiceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-mist hover:text-ink"
            >
              مشاهده فاکتور
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
