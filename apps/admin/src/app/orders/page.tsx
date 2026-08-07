"use client";

import { useEffect, useState } from "react";
import { api, formatMoney, formatOrderStatus, type Order } from "@/lib/api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .listOrders()
      .then((res) => setOrders(res.data ?? []))
      .catch(() => setError("بارگذاری سفارش‌ها ناموفق بود."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold">سفارش‌ها</h1>
      <p className="mt-1 text-sm text-muted">وضعیت سفارش‌های ثبت‌شده</p>

      {loading ? <p className="mt-8 text-sm text-muted">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-sm text-muted">{error}</p> : null}

      {!loading && !error ? (
        <div className="mt-8 overflow-x-auto border border-line bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 text-right font-medium">شناسه</th>
                <th className="px-4 py-3 text-right font-medium">وضعیت</th>
                <th className="px-4 py-3 text-right font-medium">مبلغ</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-6 text-muted">
                    سفارشی ثبت نشده است.
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3" dir="ltr">
                      {o.id}
                    </td>
                    <td className="px-4 py-3">{formatOrderStatus(o.status)}</td>
                    <td className="px-4 py-3">{formatMoney(o.total?.amountMinor)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
