"use client";

import { useEffect, useState } from "react";
import { api, formatAdminError, type MediaAsset } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
  onSelect: (asset: MediaAsset) => void;
};

export function MediaPickerModal({ open, onClose, onSelect }: Props) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    setError("");
    api
      .listMedia()
      .then((res) => setAssets(res.data ?? []))
      .catch((err) => setError(formatAdminError(err, "بارگذاری رسانه ناموفق بود.")))
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  const filtered = assets.filter((a) => {
    if (!q.trim()) return true;
    const hay = `${a.alt ?? ""} ${a.key} ${a.url}`.toLowerCase();
    return hay.includes(q.trim().toLowerCase());
  });

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const asset = await api.uploadMedia(file, { folder: "cms", alt: file.name });
      setAssets((prev) => [asset, ...prev]);
      onSelect(asset);
      onClose();
    } catch (err) {
      setError(formatAdminError(err, "آپلود ناموفق بود."));
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-ink/45" aria-label="بستن" onClick={onClose} />
      <div className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 className="text-lg font-medium text-ink">کتابخانه رسانه</h2>
            <p className="text-xs text-muted">یک تصویر انتخاب کنید یا آپلود کنید</p>
          </div>
          <button type="button" className="btn-ghost" onClick={onClose}>
            بستن
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو…"
            className="admin-input max-w-xs"
          />
          <label className="btn-primary cursor-pointer">
            {uploading ? "در حال آپلود…" : "آپلود تصویر"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={onUpload}
              disabled={uploading}
            />
          </label>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {error ? <p className="mb-3 text-sm text-red-700">{error}</p> : null}
          {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
          {!loading && !filtered.length ? (
            <p className="py-16 text-center text-sm text-muted">رسانه‌ای یافت نشد.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => {
                    onSelect(asset);
                    onClose();
                  }}
                  className="overflow-hidden rounded-xl border border-line text-right transition hover:border-teal-700 hover:shadow-soft"
                >
                  <img
                    src={asset.url}
                    alt={asset.alt || asset.key}
                    className="aspect-square w-full object-cover"
                  />
                  <div className="truncate px-2 py-2 text-[11px] text-muted">{asset.alt || asset.key}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
