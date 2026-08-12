"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Boxes,
  FileText,
  FolderKanban,
  MessageSquare,
  Package,
} from "lucide-react";
import { api, formatAdminError, type CmsDashboard } from "@/lib/api";
import { CMS_SECTION_META } from "@/lib/cms-sections";

export default function AdminDashboard() {
  const [data, setData] = useState<CmsDashboard | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getCmsDashboard()
      .then(setData)
      .catch((err) => setError(formatAdminError(err, "بارگذاری داشبورد ناموفق بود.")))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: "محصولات", value: data?.products, href: "/products", icon: Package },
    { label: "مجموعه‌ها", value: data?.collections, href: "/collections", icon: Boxes },
    { label: "پروژه‌ها", value: data?.projects, href: "/projects", icon: FolderKanban },
    { label: "پیش‌نویس‌های CMS", value: data?.drafts, href: "/cms", icon: FileText },
    { label: "پیام‌های جدید", value: data?.openLeads, href: "/leads", icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-ink">داشبورد</h1>
        <p className="mt-1 text-sm text-muted">نمای کلی محتوا و عملیات رز لایتینگ</p>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <Link key={card.href + card.label} href={card.href} className="admin-card p-5 transition hover:shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted">{card.label}</p>
              <card.icon className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 text-3xl font-light text-ink">
              {card.value == null ? "—" : new Intl.NumberFormat("fa-IR").format(card.value)}
            </p>
          </Link>
        ))}
      </div>

      <section className="admin-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-medium text-ink">آخرین بروزرسانی‌های CMS</h2>
          <Link href="/cms" className="btn-ghost">
            همه بخش‌ها
          </Link>
        </div>
        <ul className="divide-y divide-line">
          {(data?.recent ?? []).map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
              <div>
                <Link href={`/cms/sections/${s.key}`} className="font-medium text-ink hover:underline">
                  {s.label || CMS_SECTION_META[s.key]?.label || s.key}
                </Link>
                <span className="mr-2 font-mono text-[11px] text-muted" dir="ltr">
                  {s.key}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                {s.status === "PUBLISHED" ? (
                  <span className="status-published">منتشر</span>
                ) : (
                  <span className="status-draft">پیش‌نویس</span>
                )}
                {new Date(s.updatedAt).toLocaleString("fa-IR")}
              </div>
            </li>
          ))}
          {!loading && !(data?.recent ?? []).length ? (
            <li className="py-6 text-sm text-muted">هنوز بروزرسانی ثبت نشده.</li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}
