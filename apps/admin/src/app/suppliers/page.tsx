"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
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

  const [nameFa, setNameFa] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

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

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setSaving(true);
    try {
      await api.createSupplier({
        nameFa: nameFa.trim(),
        phone: phone.trim() || undefined,
        note: note.trim() || undefined,
      });
      setMessage("تأمین‌کننده ایجاد شد.");
      setNameFa("");
      setPhone("");
      setNote("");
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
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-ink">تأمین‌کنندگان</h1>
        <p className="mt-1 text-sm text-muted">
          مدیریت تأمین‌کنندگان و تغییر گروهی قیمت خرید/فروش
        </p>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}

      <div className="grid gap-6 xl:grid-cols-[1fr_340px_340px]">
        <section className="space-y-3">
          <h2 className="text-sm font-medium text-ink">فهرست</h2>
          {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
          {!loading && !suppliers.length ? (
            <div className="admin-card p-8 text-sm text-muted">تأمین‌کننده‌ای ثبت نشده.</div>
          ) : null}
          {suppliers.map((s) => (
            <div key={s.id} className="admin-card space-y-3 p-4">
              {editingId === s.id ? (
                <>
                  <div>
                    <label className="admin-label">نام</label>
                    <input
                      className="admin-input"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="admin-label">تلفن</label>
                    <input
                      className="admin-input"
                      dir="ltr"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="admin-label">یادداشت</label>
                    <textarea
                      className="admin-input min-h-[72px]"
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={saving}
                      onClick={() => void saveEdit()}
                    >
                      ذخیره
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setEditingId(null)}
                    >
                      انصراف
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{s.nameFa}</p>
                    <p className="mt-1 text-xs text-muted" dir="ltr">
                      {s.phone || "—"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {new Intl.NumberFormat("fa-IR").format(s.productCount)} محصول
                      {s.note ? ` · ${s.note}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {confirmDeleteId === s.id ? (
                      <>
                        <button
                          type="button"
                          className="btn-primary bg-red-700 hover:bg-red-800"
                          disabled={deletingId === s.id}
                          onClick={() => void onDelete(s.id)}
                        >
                          {deletingId === s.id ? "…" : "تأیید حذف"}
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          خیر
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => startEdit(s)}
                        >
                          ویرایش
                        </button>
                        <button
                          type="button"
                          className="btn-ghost text-red-700"
                          onClick={() => setConfirmDeleteId(s.id)}
                          aria-label={`حذف ${s.nameFa}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </section>

        <form onSubmit={onCreate} className="admin-card h-fit space-y-4 p-5">
          <h2 className="font-medium text-ink">افزودن تأمین‌کننده</h2>
          <div>
            <label className="admin-label">نام</label>
            <input
              className="admin-input"
              required
              value={nameFa}
              onChange={(e) => setNameFa(e.target.value)}
            />
          </div>
          <div>
            <label className="admin-label">تلفن (اختیاری)</label>
            <input
              className="admin-input"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div>
            <label className="admin-label">یادداشت (اختیاری)</label>
            <textarea
              className="admin-input min-h-[72px]"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary w-full" disabled={saving}>
            <Plus className="h-4 w-4" />
            {saving ? "…" : "ایجاد"}
          </button>
        </form>

        <form onSubmit={onAdjust} className="admin-card h-fit space-y-4 p-5">
          <h2 className="font-medium text-ink">تغییر گروهی قیمت</h2>
          <p className="text-xs text-muted">
            عدد مثبت = افزایش، عدد منفی = کاهش. روی همه محصولات آن تأمین‌کننده اعمال می‌شود.
          </p>
          <div>
            <label className="admin-label">تأمین‌کننده</label>
            <select
              required
              className="admin-input"
              value={adjustSupplierId}
              onChange={(e) => setAdjustSupplierId(e.target.value)}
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
          </div>
          <div>
            <label className="admin-label">هدف قیمت</label>
            <select
              className="admin-input"
              value={adjustTarget}
              onChange={(e) => setAdjustTarget(e.target.value as PriceAdjustTarget)}
            >
              <option value="SELL">قیمت فروش</option>
              <option value="PURCHASE">قیمت خرید</option>
              <option value="BOTH">هر دو</option>
            </select>
          </div>
          <div>
            <label className="admin-label">نوع تغییر</label>
            <select
              className="admin-input"
              value={adjustMode}
              onChange={(e) => setAdjustMode(e.target.value as PriceAdjustMode)}
            >
              <option value="PERCENT">درصد</option>
              <option value="FIXED">مبلغ ثابت (ریال)</option>
            </select>
          </div>
          <div>
            <label className="admin-label">
              {adjustMode === "PERCENT" ? "مقدار درصد" : "مقدار ریال"}
            </label>
            <input
              type="number"
              required
              className="admin-input"
              dir="ltr"
              value={adjustValue}
              onChange={(e) => setAdjustValue(e.target.value)}
              placeholder={adjustMode === "PERCENT" ? "مثال: 10 یا -5" : "مثال: 100000 یا -50000"}
            />
            <p className="admin-help">مثبت = افزایش · منفی = کاهش</p>
          </div>
          {preview ? (
            <p className="text-sm text-muted">
              تحت تأثیر: {new Intl.NumberFormat("fa-IR").format(preview.updatedProducts)} محصول،{" "}
              {new Intl.NumberFormat("fa-IR").format(preview.updatedVariants)} تنوع
            </p>
          ) : null}
          <button type="submit" className="btn-primary w-full" disabled={adjusting}>
            {adjusting ? "…" : "اعمال تغییر قیمت"}
          </button>
          {adjustMessage ? <p className="text-sm text-teal-800">{adjustMessage}</p> : null}
        </form>
      </div>
    </div>
  );
}
