"use client";

import { type FormEvent, useEffect, useState } from "react";
import { api, getApiBaseUrl } from "@/lib/api";

export default function SettingsPage() {
  const [feePercent, setFeePercent] = useState("0");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .getSettings()
      .then((res) => setFeePercent(String(res.installmentFeePercent ?? 0)))
      .catch(() => setError("بارگذاری تنظیمات ناموفق بود."))
      .finally(() => setLoading(false));
  }, []);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setError("");
    const value = Number(feePercent);
    if (!Number.isFinite(value) || value < 0 || value > 100) {
      setMessage("درصد هزینه اقساط باید بین ۰ تا ۱۰۰ باشد.");
      return;
    }
    setSaving(true);
    try {
      const res = await api.updateSettings({ installmentFeePercent: value });
      setFeePercent(String(res.installmentFeePercent));
      setMessage("تنظیمات ذخیره شد.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "ذخیره تنظیمات ناموفق بود.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">تنظیمات</h1>
        <p className="mt-1 text-sm text-muted">پیکربندی فروشگاه و اتصال سرور</p>
      </header>

      <dl className="space-y-3 border border-line bg-white p-5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">آدرس API</dt>
          <dd dir="ltr">{getApiBaseUrl()}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">زبان</dt>
          <dd>فارسی (راست‌به‌چپ)</dd>
        </div>
      </dl>

      {loading ? <p className="text-sm text-muted">در حال بارگذاری تنظیمات از سرور…</p> : null}
      {error ? <p className="text-sm text-muted">{error}</p> : null}

      {!loading && !error ? (
        <form onSubmit={onSave} className="max-w-xl space-y-4 border border-line bg-white p-5">
          <h2 className="text-sm font-medium">پرداخت اقساطی</h2>
          <label className="block space-y-1 text-sm">
            <span>درصد هزینه اقساط</span>
            <input
              type="number"
              min={0}
              max={100}
              step={0.1}
              required
              value={feePercent}
              onChange={(e) => setFeePercent(e.target.value)}
              className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
            />
          </label>
          <p className="text-sm text-muted">
            این درصد فقط وقتی مشتری پرداخت اقساطی را انتخاب کند به مبلغ کل اضافه می‌شود.
          </p>
          <button
            type="submit"
            disabled={saving}
            className="bg-ink px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            ذخیره
          </button>
          {message ? <p className="text-sm text-muted">{message}</p> : null}
        </form>
      ) : null}
    </div>
  );
}
