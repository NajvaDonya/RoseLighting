"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Eye, Pencil } from "lucide-react";
import { api, formatAdminError, type CmsSectionRow } from "@/lib/api";
import { CMS_SECTION_META } from "@/lib/cms-sections";

export default function CmsHomePage() {
  const [sections, setSections] = useState<CmsSectionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.listCmsSections();
      setSections(res.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری بخش‌ها ناموفق بود."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function toggleEnabled(section: CmsSectionRow) {
    setBusyKey(section.key);
    setMessage("");
    setError("");
    try {
      const updated = await api.upsertCmsSection(section.key, {
        enabled: !section.enabled,
        revisionNote: section.enabled ? "غیرفعال‌سازی" : "فعال‌سازی",
      });
      setSections((prev) => prev.map((s) => (s.key === updated.key ? updated : s)));
      setMessage(updated.enabled ? "بخش فعال شد." : "بخش غیرفعال شد.");
    } catch (err) {
      setError(formatAdminError(err, "به‌روزرسانی وضعیت ناموفق بود."));
    } finally {
      setBusyKey(null);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const next = [...sections];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    const tmp = next[index]!;
    next[index] = next[target]!;
    next[target] = tmp;
    setSections(next);
    setBusyKey(tmp.key);
    setError("");
    try {
      const res = await api.reorderCmsSections(next.map((s) => s.key));
      setSections(res.data ?? next);
      setMessage("ترتیب ذخیره شد.");
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ترتیب ناموفق بود."));
      void refresh();
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">بخش‌های صفحه خانه</h1>
          <p className="mt-1 text-sm text-muted">
            ویرایش بصری محتوا — بدون JSON. ترتیب و وضعیت انتشار را از اینجا مدیریت کنید.
          </p>
        </div>
        <a
          href={process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          <Eye className="h-4 w-4" />
          پیش‌نمایش سایت
        </a>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      <ul className="space-y-3">
        {sections.map((section, index) => {
          const meta = CMS_SECTION_META[section.key];
          return (
            <li key={section.key} className="admin-card flex flex-wrap items-center gap-4 p-4 md:p-5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-medium text-ink">
                    {section.label || meta?.label || section.title}
                  </h2>
                  <span className="rounded-md bg-sand px-2 py-0.5 font-mono text-[11px] text-muted" dir="ltr">
                    {section.key}
                  </span>
                  {section.status === "PUBLISHED" ? (
                    <span className="status-published">منتشرشده</span>
                  ) : (
                    <span className="status-draft">پیش‌نویس</span>
                  )}
                  {!section.enabled ? (
                    <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs text-amber-800">
                      غیرفعال
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-muted">
                  {meta?.description}
                  {" · "}
                  آخرین بروزرسانی{" "}
                  {new Date(section.updatedAt).toLocaleString("fa-IR")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="btn-ghost"
                  disabled={index === 0 || busyKey === section.key}
                  onClick={() => void move(index, -1)}
                  aria-label="بالا"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  disabled={index === sections.length - 1 || busyKey === section.key}
                  onClick={() => void move(index, 1)}
                  aria-label="پایین"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  disabled={busyKey === section.key}
                  onClick={() => void toggleEnabled(section)}
                >
                  {section.enabled ? "غیرفعال" : "فعال"}
                </button>
                <Link href={`/cms/sections/${section.key}`} className="btn-primary">
                  <Pencil className="h-4 w-4" />
                  ویرایش
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
