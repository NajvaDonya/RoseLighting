"use client";

import { type FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Row = {
  sku: string;
  onHand?: number;
  reserved?: number;
  available?: number;
  productName?: string;
};

export default function InventoryPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [sku, setSku] = useState("");
  const [delta, setDelta] = useState("");
  const [adjusting, setAdjusting] = useState(false);
  const [adjustMsg, setAdjustMsg] = useState("");

  function load() {
    setLoading(true);
    setError("");
    api
      .getInventory()
      .then((res) => setRows(res.data ?? []))
      .catch(() => setError("بارگذاری موجودی ناموفق بود."))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
  }, []);

  async function onAdjust(e: FormEvent) {
    e.preventDefault();
    setAdjusting(true);
    setAdjustMsg("");
    try {
      const d = parseInt(delta, 10);
      if (Number.isNaN(d) || d === 0) {
        setAdjustMsg("مقدار تغییر باید عدد غیرصفر باشد.");
        return;
      }
      await api.adjustInventory(sku.trim(), d);
      setAdjustMsg("موجودی به‌روز شد.");
      setSku("");
      setDelta("");
      load();
    } catch {
      setAdjustMsg("تغییر موجودی ناموفق بود.");
    } finally {
      setAdjusting(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">موجودی</h1>
      <p className="mt-1 text-sm text-muted">سطح موجودی کالاها</p>

      <form onSubmit={onAdjust} className="mt-8 flex flex-wrap items-end gap-3 border border-line bg-white p-4">
        <label className="block text-sm">
          <span className="text-muted">کد کالا</span>
          <input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
            dir="ltr"
            className="mt-1 block w-40 border border-line px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          <span className="text-muted">مقدار تغییر</span>
          <input
            value={delta}
            onChange={(e) => setDelta(e.target.value)}
            required
            type="number"
            dir="ltr"
            className="mt-1 block w-28 border border-line px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={adjusting}
          className="bg-charcoal px-4 py-2 text-sm text-white disabled:opacity-60"
        >
          {adjusting ? "در حال ثبت…" : "اعمال تغییر"}
        </button>
        {adjustMsg ? <p className="w-full text-sm text-muted">{adjustMsg}</p> : null}
      </form>

      {loading ? <p className="mt-8 text-sm text-muted">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-sm text-muted">{error}</p> : null}

      {!loading && !error ? (
        <div className="mt-8 overflow-x-auto border border-line bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-line text-muted">
              <tr>
                <th className="px-4 py-3 text-right font-medium">محصول</th>
                <th className="px-4 py-3 text-right font-medium">کد کالا</th>
                <th className="px-4 py-3 text-right font-medium">موجود</th>
                <th className="px-4 py-3 text-right font-medium">رزرو</th>
                <th className="px-4 py-3 text-right font-medium">قابل فروش</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-muted">
                    داده‌ای نیست.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.sku} className="border-b border-line last:border-0">
                    <td className="px-4 py-3">{r.productName ?? "—"}</td>
                    <td className="px-4 py-3" dir="ltr">
                      {r.sku}
                    </td>
                    <td className="px-4 py-3">{r.onHand ?? "—"}</td>
                    <td className="px-4 py-3">{r.reserved ?? "—"}</td>
                    <td className="px-4 py-3">{r.available ?? "—"}</td>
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
