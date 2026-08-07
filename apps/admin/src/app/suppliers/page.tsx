"use client";

import { type FormEvent, useEffect, useState } from "react";
import {
  api,
  formatAdminError,
  type PriceAdjustMode,
  type PriceAdjustTarget,
  type Supplier,
} from "@/lib/api";

export default function SuppliersPage() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [adjustMessage, setAdjustMessage] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editNote, setEditNote] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const [adjustSupplierId, setAdjustSupplierId] = useState("");
  const [adjustTarget, setAdjustTarget] = useState<PriceAdjustTarget>("SELL");
  const [adjustMode, setAdjustMode] = useState<PriceAdjustMode>("PERCENT");
  const [adjustValue, setAdjustValue] = useState("");
  const [preview, setPreview] = useState<{
    updatedProducts: number;
    updatedVariants: number;
  } | null>(null);
  const [adjusting, setAdjusting] = useState(false);

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const res = await api.listSuppliers();
      setSuppliers(res.data ?? []);
    } catch {
      setError("بارگذاری تأمین‌کنندگان ناموفق بود.");
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    if (!adjustSupplierId) {
      setPreview(null);
      return;
    }
    let cancelled = false;
    api
      .previewSupplierAdjust(adjustSupplierId)
      .then((res) => {
        if (!cancelled) {
          setPreview({
            updatedProducts: res.updatedProducts,
            updatedVariants: res.updatedVariants,
          });
        }
      })
      .catch(() => {
        if (!cancelled) setPreview(null);
      });
    return () => {
      cancelled = true;
    };
  }, [adjustSupplierId]);

  async function onCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    setSaving(true);
    try {
      await api.createSupplier({
        nameFa: String(form.get("nameFa") ?? "").trim(),
        phone: String(form.get("phone") ?? "").trim() || undefined,
        note: String(form.get("note") ?? "").trim() || undefined,
      });
      setMessage("تأمین‌کننده ایجاد شد.");
      formEl.reset();
      await refresh();
    } catch (err) {
      setMessage(formatAdminError(err, "ایجاد ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  function startEdit(s: Supplier) {
    setEditingId(s.id);
    setEditName(s.nameFa);
    setEditPhone(s.phone ?? "");
    setEditNote(s.note ?? "");
    setConfirmDeleteId(null);
  }

  async function saveEdit() {
    if (!editingId) return;
    setMessage("");
    setSaving(true);
    try {
      await api.updateSupplier(editingId, {
        nameFa: editName.trim(),
        phone: editPhone.trim() || null,
        note: editNote.trim() || null,
      });
      setEditingId(null);
      setMessage("تأمین‌کننده به‌روز شد.");
      await refresh();
    } catch (err) {
      setMessage(formatAdminError(err, "ویرایش ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  async function onDelete(id: string) {
    setMessage("");
    setDeletingId(id);
    try {
      await api.deleteSupplier(id);
      setConfirmDeleteId(null);
      setMessage("تأمین‌کننده حذف شد.");
      if (adjustSupplierId === id) setAdjustSupplierId("");
      await refresh();
    } catch (err) {
      setMessage(formatAdminError(err, "حذف ناموفق بود."));
    } finally {
      setDeletingId(null);
    }
  }

  async function onAdjust(e: FormEvent) {
    e.preventDefault();
    setAdjustMessage("");
    const value = Number(adjustValue);
    if (!adjustSupplierId) {
      setAdjustMessage("تأمین‌کننده را انتخاب کنید.");
      return;
    }
    if (!Number.isFinite(value) || value === 0) {
      setAdjustMessage("مقدار تغییر باید عدد غیرصفر باشد.");
      return;
    }
    setAdjusting(true);
    try {
      const res = await api.adjustSupplierPrices(adjustSupplierId, {
        target: adjustTarget,
        mode: adjustMode,
        value,
      });
      setAdjustMessage(
        `قیمت‌ها به‌روز شد: ${res.updatedProducts} محصول، ${res.updatedVariants} تنوع.`,
      );
      await refresh();
    } catch (err) {
      setAdjustMessage(formatAdminError(err, "تغییر قیمت ناموفق بود."));
    } finally {
      setAdjusting(false);
    }
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">تأمین‌کنندگان</h1>
        <p className="mt-1 text-sm text-muted">مدیریت تأمین‌کنندگان و تغییر گروهی قیمت</p>
      </header>

      <form onSubmit={onCreate} className="max-w-xl space-y-4 border border-line bg-white p-5">
        <h2 className="text-sm font-medium">افزودن تأمین‌کننده</h2>
        <label className="block space-y-1 text-sm">
          <span>نام</span>
          <input
            name="nameFa"
            required
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>تلفن (اختیاری)</span>
          <input
            name="phone"
            dir="ltr"
            className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>یادداشت (اختیاری)</span>
          <textarea
            name="note"
            rows={2}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="bg-ink px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          ذخیره
        </button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>

      <section>
        <h2 className="mb-3 text-sm font-medium">فهرست</h2>
        {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
        {error ? <p className="text-sm text-muted">{error}</p> : null}
        {!loading && !error ? (
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="px-4 py-3 text-right font-medium">نام</th>
                  <th className="px-4 py-3 text-right font-medium">تلفن</th>
                  <th className="px-4 py-3 text-right font-medium">تعداد محصولات</th>
                  <th className="px-4 py-3 text-center font-medium">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-6 text-muted">
                      تأمین‌کننده‌ای نیست.
                    </td>
                  </tr>
                ) : (
                  suppliers.map((s) => (
                    <tr key={s.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3">
                        {editingId === s.id ? (
                          <input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full border border-line px-2 py-1"
                          />
                        ) : (
                          s.nameFa
                        )}
                      </td>
                      <td className="px-4 py-3" dir="ltr">
                        {editingId === s.id ? (
                          <input
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="w-full border border-line px-2 py-1 text-left"
                            dir="ltr"
                          />
                        ) : (
                          s.phone || "—"
                        )}
                      </td>
                      <td className="px-4 py-3">{s.productCount}</td>
                      <td className="px-4 py-3">
                        {editingId === s.id ? (
                          <div className="flex flex-col gap-2">
                            <textarea
                              value={editNote}
                              onChange={(e) => setEditNote(e.target.value)}
                              rows={2}
                              placeholder="یادداشت"
                              className="w-full border border-line px-2 py-1 text-right"
                            />
                            <div className="flex justify-center gap-1">
                              <button
                                type="button"
                                onClick={() => void saveEdit()}
                                disabled={saving}
                                className="rounded bg-ink px-2 py-1 text-xs text-white disabled:opacity-50"
                              >
                                ذخیره
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="rounded border border-line px-2 py-1 text-xs"
                              >
                                انصراف
                              </button>
                            </div>
                          </div>
                        ) : confirmDeleteId === s.id ? (
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => void onDelete(s.id)}
                              disabled={deletingId === s.id}
                              className="rounded bg-red-600 px-2 py-1 text-xs text-white disabled:opacity-50"
                            >
                              {deletingId === s.id ? "…" : "بله"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded border border-line px-2 py-1 text-xs"
                            >
                              خیر
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEdit(s)}
                              className="text-xs text-muted hover:text-ink"
                            >
                              ویرایش
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(s.id)}
                              className="text-xs text-muted hover:text-red-600"
                            >
                              حذف
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      <form onSubmit={onAdjust} className="max-w-xl space-y-4 border border-line bg-white p-5">
        <h2 className="text-sm font-medium">تغییر گروهی قیمت</h2>
        <label className="block space-y-1 text-sm">
          <span>تأمین‌کننده</span>
          <select
            required
            value={adjustSupplierId}
            onChange={(e) => setAdjustSupplierId(e.target.value)}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          >
            <option value="" disabled>
              انتخاب تأمین‌کننده
            </option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nameFa} ({s.productCount} محصول)
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>هدف قیمت</span>
          <select
            value={adjustTarget}
            onChange={(e) => setAdjustTarget(e.target.value as PriceAdjustTarget)}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          >
            <option value="SELL">قیمت فروش</option>
            <option value="PURCHASE">قیمت خرید</option>
            <option value="BOTH">هر دو</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>نوع تغییر</span>
          <select
            value={adjustMode}
            onChange={(e) => setAdjustMode(e.target.value as PriceAdjustMode)}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          >
            <option value="PERCENT">درصد</option>
            <option value="FIXED">مبلغ ثابت (ریال)</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>
            {adjustMode === "PERCENT"
              ? "مقدار درصد (مثبت = افزایش، منفی = کاهش)"
              : "مقدار ریال (مثبت = افزایش، منفی = کاهش)"}
          </span>
          <input
            type="number"
            required
            value={adjustValue}
            onChange={(e) => setAdjustValue(e.target.value)}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        {preview ? (
          <p className="text-sm text-muted">
            تحت تأثیر: {preview.updatedProducts} محصول، {preview.updatedVariants} تنوع
          </p>
        ) : null}
        <button
          type="submit"
          disabled={adjusting}
          className="bg-ink px-4 py-2 text-sm text-white disabled:opacity-50"
        >
          اعمال تغییر قیمت
        </button>
        {adjustMessage ? <p className="text-sm text-muted">{adjustMessage}</p> : null}
      </form>
    </div>
  );
}
