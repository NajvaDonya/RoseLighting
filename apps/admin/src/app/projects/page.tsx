"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { api, formatAdminError, type ProjectRow } from "@/lib/api";
import { MediaPickerModal } from "@/components/cms/MediaPickerModal";

function slugify(input: string) {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, "")
    .slice(0, 60);
}

export default function ProjectsPage() {
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<ProjectRow | null>(null);
  const [titleFa, setTitleFa] = useState("");
  const [slug, setSlug] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [gallery, setGallery] = useState<string[]>([]);
  const [designer, setDesigner] = useState("");
  const [year, setYear] = useState("");
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<"cover" | "gallery" | null>(null);
  const [saving, setSaving] = useState(false);

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const res = await api.listProjects();
      setRows(res.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری پروژه‌ها ناموفق بود."));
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
    setLocation("");
    setProjectType("");
    setDescription("");
    setCoverUrl("");
    setGallery([]);
    setDesigner("");
    setYear("");
    setFeatured(false);
    setPublished(false);
  }

  function startEdit(row: ProjectRow) {
    setEditing(row);
    setTitleFa(row.titleFa);
    setSlug(row.slug);
    setLocation(row.location ?? "");
    setProjectType(row.projectType ?? "");
    setDescription(row.description ?? "");
    setCoverUrl(row.coverUrl ?? "");
    setGallery(row.gallery ?? []);
    setDesigner(row.designer ?? "");
    setYear(row.year ? String(row.year) : "");
    setFeatured(row.featured);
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
        location: location || undefined,
        projectType: projectType || undefined,
        description: description || undefined,
        coverUrl: coverUrl || undefined,
        gallery,
        designer: designer || undefined,
        year: year ? Number(year) : undefined,
        featured,
        published,
      };
      if (editing) {
        await api.updateProject(editing.id, payload);
        setMessage("پروژه به‌روز شد.");
      } else {
        await api.createProject(payload);
        setMessage("پروژه ایجاد شد.");
      }
      resetForm();
      await refresh();
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-ink">پروژه‌ها</h1>
        <p className="mt-1 text-sm text-muted">پروژه‌های اجرایی و گالری تصاویر</p>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-3">
          {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
          {!loading && !rows.length ? (
            <div className="admin-card p-8 text-sm text-muted">هنوز پروژه‌ای ثبت نشده.</div>
          ) : null}
          {rows.map((row) => (
            <div key={row.id} className="admin-card flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-ink">{row.titleFa}</p>
                  {row.featured ? (
                    <span className="rounded-full bg-gold/20 px-2 py-0.5 text-xs text-gold-deep">ویژه</span>
                  ) : null}
                  {row.published ? (
                    <span className="status-published">منتشر</span>
                  ) : (
                    <span className="status-draft">پیش‌نویس</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted">
                  {[row.location, row.projectType, row.year].filter(Boolean).join(" · ") || "—"}
                </p>
              </div>
              <button type="button" className="btn-secondary" onClick={() => startEdit(row)}>
                ویرایش
              </button>
              <button
                type="button"
                className="btn-ghost text-red-700"
                onClick={async () => {
                  if (!confirm("حذف این پروژه؟")) return;
                  try {
                    await api.deleteProject(row.id);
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
            <h2 className="font-medium text-ink">{editing ? "ویرایش پروژه" : "پروژه جدید"}</h2>
            {editing ? (
              <button type="button" className="btn-ghost" onClick={resetForm}>
                انصراف
              </button>
            ) : null}
          </div>
          <div>
            <label className="admin-label">عنوان</label>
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
            <label className="admin-label">نامک</label>
            <input className="admin-input" dir="ltr" required value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="admin-label">مکان</label>
              <input className="admin-input" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <label className="admin-label">نوع</label>
              <input className="admin-input" value={projectType} onChange={(e) => setProjectType(e.target.value)} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="admin-label">طراح</label>
              <input className="admin-input" value={designer} onChange={(e) => setDesigner(e.target.value)} />
            </div>
            <div>
              <label className="admin-label">سال</label>
              <input className="admin-input" dir="ltr" value={year} onChange={(e) => setYear(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="admin-label">توضیح</label>
            <textarea
              className="admin-input min-h-[80px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label className="admin-label">کاور</label>
            {coverUrl ? (
              <img src={coverUrl} alt="" className="mb-2 aspect-video w-full rounded-xl object-cover" />
            ) : null}
            <button type="button" className="btn-secondary" onClick={() => setPickerTarget("cover")}>
              انتخاب کاور
            </button>
          </div>
          <div>
            <label className="admin-label">گالری ({gallery.length})</label>
            <div className="mb-2 grid grid-cols-3 gap-2">
              {gallery.map((url) => (
                <img key={url} src={url} alt="" className="aspect-square rounded-lg object-cover" />
              ))}
            </div>
            <button type="button" className="btn-secondary" onClick={() => setPickerTarget("gallery")}>
              افزودن به گالری
            </button>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
            ویژه
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            منتشر شود
          </label>
          <button type="submit" className="btn-primary w-full" disabled={saving}>
            <Plus className="h-4 w-4" />
            {saving ? "…" : editing ? "ذخیره" : "ایجاد پروژه"}
          </button>
        </form>
      </div>

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        onSelect={(asset) => {
          if (pickerTarget === "cover") setCoverUrl(asset.url);
          if (pickerTarget === "gallery") setGallery((g) => [...g, asset.url]);
          setPickerTarget(null);
        }}
      />
    </div>
  );
}
