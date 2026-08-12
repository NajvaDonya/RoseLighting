"use client";

import { type FormEvent, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { api, formatAdminError, type CollectionRow } from "@/lib/api";
import { MediaPickerModal } from "@/components/cms/MediaPickerModal";

function slugify(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, "")
    .slice(0, 60);
}

export default function CollectionsPage() {
  const [rows, setRows] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [titleFa, setTitleFa] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [published, setPublished] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [editing, setEditing] = useState<CollectionRow | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const res = await api.listCollections();
      setRows(res.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری مجموعه‌ها ناموفق بود."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  function resetForm() {
    setEditing(null);
    setTitleFa("");
    setSlug("");
    setDescription("");
    setCoverUrl("");
    setPublished(false);
  }

  function startEdit(row: CollectionRow) {
    setEditing(row);
    setTitleFa(row.titleFa);
    setSlug(row.slug);
    setDescription(row.description ?? "");
    setCoverUrl(row.coverUrl ?? "");
    setPublished(row.published);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const payload = {
        titleFa,
        slug: slug || slugify(titleFa),
        description,
        coverUrl: coverUrl || undefined,
        published,
      };
      if (editing) {
        await api.updateCollection(editing.id, payload);
        setMessage("مجموعه به‌روز شد.");
      } else {
        await api.createCollection(payload);
        setMessage("مجموعه ایجاد شد.");
      }
      resetForm();
      await refresh();
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const next = [...rows];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    const tmp = next[index]!;
    next[index] = next[target]!;
    next[target] = tmp;
    setRows(next);
    try {
      // sequential patch sortOrder
      await Promise.all(
        next.map((row, i) => api.updateCollection(row.id, { sortOrder: (i + 1) * 10 })),
      );
      setMessage("ترتیب ذخیره شد.");
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ترتیب ناموفق بود."));
      void refresh();
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-ink">مجموعه‌ها</h1>
        <p className="mt-1 text-sm text-muted">مدیریت مجموعه‌های گالری و ترتیب نمایش</p>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
          {!loading && !rows.length ? (
            <div className="admin-card p-8 text-sm text-muted">هنوز مجموعه‌ای ثبت نشده.</div>
          ) : null}
          {rows.map((row, index) => (
            <div key={row.id} className="admin-card flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-ink">{row.titleFa}</p>
                  <span className="font-mono text-[11px] text-muted" dir="ltr">
                    {row.slug}
                  </span>
                  {row.published ? (
                    <span className="status-published">منتشر</span>
                  ) : (
                    <span className="status-draft">پیش‌نویس</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">
                  {row.productCount ?? 0} محصول ·{" "}
                  {new Date(row.updatedAt).toLocaleDateString("fa-IR")}
                </p>
              </div>
              <button type="button" className="btn-ghost" disabled={index === 0} onClick={() => void move(index, -1)}>
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="btn-ghost"
                disabled={index === rows.length - 1}
                onClick={() => void move(index, 1)}
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button type="button" className="btn-secondary" onClick={() => startEdit(row)}>
                ویرایش
              </button>
              <button
                type="button"
                className="btn-ghost text-red-700"
                onClick={async () => {
                  if (!confirm("حذف این مجموعه؟")) return;
                  try {
                    await api.deleteCollection(row.id);
                    await refresh();
                  } catch (err) {
                    setError(formatAdminError(err, "حذف ناموفق بود."));
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="admin-card h-fit space-y-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-ink">{editing ? "ویرایش مجموعه" : "مجموعه جدید"}</h2>
            {editing ? (
              <button type="button" className="btn-ghost" onClick={resetForm}>
                انصراف
              </button>
            ) : null}
          </div>
          <div>
            <label className="admin-label">عنوان فارسی</label>
            <input
              className="admin-input"
              required
              value={titleFa}
              onChange={(e) => {
                setTitleFa(e.target.value);
                if (!editing && !slug) setSlug(slugify(e.target.value));
              }}
            />
          </div>
          <div>
            <label className="admin-label">نامک (URL)</label>
            <input
              className="admin-input"
              dir="ltr"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
            />
          </div>
          <div>
            <label className="admin-label">توضیح</label>
            <textarea
              className="admin-input min-h-[90px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label className="admin-label">تصویر کاور</label>
            {coverUrl ? (
              <img src={coverUrl} alt="" className="mb-2 aspect-video w-full rounded-xl object-cover" />
            ) : null}
            <button type="button" className="btn-secondary" onClick={() => setPickerOpen(true)}>
              انتخاب از رسانه
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            منتشر شود
          </label>
          <button type="submit" className="btn-primary w-full" disabled={saving}>
            <Plus className="h-4 w-4" />
            {saving ? "…" : editing ? "ذخیره تغییرات" : "ایجاد مجموعه"}
          </button>
        </form>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(asset) => {
          setCoverUrl(asset.url);
          setPickerOpen(false);
        }}
      />
    </div>
  );
}
