"use client";

import { useEffect, useState } from "react";
import { api, formatAdminError, type MediaAsset } from "@/lib/api";

export default function MediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [alt, setAlt] = useState("");
  const [focalX, setFocalX] = useState("0.5");
  const [focalY, setFocalY] = useState("0.5");
  const [saving, setSaving] = useState(false);

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const res = await api.listMedia();
      setAssets(res.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری رسانه ناموفق بود."));
      setAssets([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  function selectAsset(asset: MediaAsset) {
    setSelected(asset);
    setAlt(asset.alt ?? "");
    setFocalX(String(asset.focalX ?? 0.5));
    setFocalY(String(asset.focalY ?? 0.5));
    setMessage("");
  }

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    setError("");
    try {
      const asset = await api.uploadMedia(file, { folder: "products", alt: file.name });
      setAssets((prev) => [asset, ...prev]);
      selectAsset(asset);
      setMessage("تصویر بارگذاری شد.");
    } catch (err) {
      setError(formatAdminError(err, "آپلود ناموفق بود."));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onSave() {
    if (!selected) return;
    setSaving(true);
    setMessage("");
    setError("");
    try {
      const updated = await api.updateMedia(selected.id, {
        alt,
        focalX: Number(focalX),
        focalY: Number(focalY),
      });
      setAssets((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
      setSelected(updated);
      setMessage("ذخیره شد.");
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">کتابخانه رسانه</h1>
          <p className="mt-1 text-sm text-muted">آپلود، alt و نقطه کانونی تصاویر</p>
        </div>
        <label className="inline-flex cursor-pointer items-center rounded-md bg-ink px-4 py-2 text-sm text-white">
          {uploading ? "در حال آپلود…" : "آپلود تصویر"}
          <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={onUpload} />
        </label>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {assets.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => selectAsset(asset)}
              className={`overflow-hidden rounded-lg border bg-white text-left ${
                selected?.id === asset.id ? "border-teal-700 ring-2 ring-teal-200" : "border-line"
              }`}
            >
              <img src={asset.url} alt={asset.alt || asset.key} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>

        <div className="space-y-4 border border-line bg-white p-5">
          <h2 className="text-sm font-medium">ویرایش رسانه</h2>
          {!selected ? (
            <p className="text-sm text-muted">یک تصویر انتخاب کنید.</p>
          ) : (
            <>
              <img
                src={selected.url}
                alt={selected.alt || selected.key}
                className="aspect-video w-full rounded-md object-cover"
                style={{ objectPosition: `${Number(focalX) * 100}% ${Number(focalY) * 100}%` }}
              />
              <label className="block space-y-1 text-sm">
                <span>متن جایگزین (alt)</span>
                <input
                  value={alt}
                  onChange={(e) => setAlt(e.target.value)}
                  className="w-full rounded border border-line px-3 py-2"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1 text-sm">
                  <span>Focal X (0–1)</span>
                  <input
                    value={focalX}
                    onChange={(e) => setFocalX(e.target.value)}
                    className="w-full rounded border border-line px-3 py-2"
                    dir="ltr"
                  />
                </label>
                <label className="block space-y-1 text-sm">
                  <span>Focal Y (0–1)</span>
                  <input
                    value={focalY}
                    onChange={(e) => setFocalY(e.target.value)}
                    className="w-full rounded border border-line px-3 py-2"
                    dir="ltr"
                  />
                </label>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={onSave}
                className="rounded-md bg-ink px-4 py-2 text-sm text-white disabled:opacity-60"
              >
                {saving ? "در حال ذخیره…" : "ذخیره"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
