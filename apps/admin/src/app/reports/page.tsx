"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  MessageSquare,
  Package,
  ShoppingBag,
  Users,
  Warehouse,
} from "lucide-react";
import {
  api,
  formatAdminError,
  formatMoney,
  formatOrderStatus,
  type ReportsSummary,
} from "@/lib/api";

const LEAD_STATUS_FA: Record<string, string> = {
  NEW: "جدید",
  CONTACTED: "تماس‌گرفته",
  QUALIFIED: "واجد شرایط",
  CLOSED: "بسته‌شده",
};

export default function ReportsPage() {
  const [data, setData] = useState<ReportsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getReportsSummary()
      .then(setData)
      .catch((err) => setError(formatAdminError(err, "بارگذاری گزارش‌ها ناموفق بود.")))
      .finally(() => setLoading(false));
  }, []);

  const lowTotal = (data?.inventory.lowStock ?? 0) + (data?.inventory.outOfStock ?? 0);

  const kpis = [
    {
      label: "سفارش‌ها",
      value: data?.orders.total,
      href: "/orders",
      icon: ShoppingBag,
    },
    {
      label: "درآمد (پرداخت‌شده+)",
      value: data ? formatMoney(data.orders.revenueMinor) : undefined,
      href: "/orders",
      icon: Package,
      raw: true,
    },
    {
      label: "سرنخ‌های باز",
      value: data?.leads.open,
      href: "/leads",
      icon: MessageSquare,
    },
    {
      label: "کمبود موجودی",
      value: lowTotal,
      href: "/inventory",
      icon: AlertTriangle,
    },
  ];

  const orderStatuses = Object.entries(data?.orders.byStatus ?? {});
  const leadStatuses = Object.entries(data?.leads.byStatus ?? {});

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink">گزارش‌ها</h1>
          <p className="mt-1 text-sm text-muted">
            نمای عملیاتی فروش، سرنخ‌ها و موجودی
            {data?.generatedAt
              ? ` · به‌روز ${new Date(data.generatedAt).toLocaleString("fa-IR")}`
              : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/orders" className="btn-secondary">
            <ShoppingBag className="h-4 w-4" />
            سفارش‌ها
          </Link>
          <Link href="/leads" className="btn-secondary">
            <MessageSquare className="h-4 w-4" />
            سرنخ‌ها
          </Link>
          <Link href="/inventory" className="btn-secondary">
            <Warehouse className="h-4 w-4" />
            موجودی
          </Link>
          <Link href="/users" className="btn-secondary">
            <Users className="h-4 w-4" />
            کاربران
          </Link>
        </div>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="admin-card p-5 transition hover:shadow-soft"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted">{kpi.label}</p>
              <kpi.icon className="h-4 w-4 text-teal-700" />
            </div>
            <p className="mt-3 text-2xl font-light text-ink">
              {kpi.value == null
                ? "—"
                : kpi.raw
                  ? kpi.value
                  : new Intl.NumberFormat("fa-IR").format(Number(kpi.value))}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="admin-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium text-ink">سفارش‌ها بر اساس وضعیت</h2>
            <Link href="/orders" className="btn-ghost text-xs">
              جزئیات
            </Link>
          </div>
          {!loading && !orderStatuses.length ? (
            <p className="text-sm text-muted">سفارشی ثبت نشده.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {orderStatuses.map(([status, count]) => (
                <li key={status} className="flex items-center justify-between py-2.5">
                  <span>{formatOrderStatus(status)}</span>
                  <span className="font-medium text-ink">
                    {new Intl.NumberFormat("fa-IR").format(count)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium text-ink">سرنخ‌ها بر اساس وضعیت</h2>
            <Link href="/leads" className="btn-ghost text-xs">
              جزئیات
            </Link>
          </div>
          <p className="mb-3 text-xs text-muted">
            کل:{" "}
            {data ? new Intl.NumberFormat("fa-IR").format(data.leads.total) : "—"} · باز:{" "}
            {data ? new Intl.NumberFormat("fa-IR").format(data.leads.open) : "—"}
          </p>
          {!loading && !leadStatuses.length ? (
            <p className="text-sm text-muted">سرنخی ثبت نشده.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {leadStatuses.map(([status, count]) => (
                <li key={status} className="flex items-center justify-between py-2.5">
                  <span>{LEAD_STATUS_FA[status] ?? status}</span>
                  <span className="font-medium text-ink">
                    {new Intl.NumberFormat("fa-IR").format(count)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-medium text-ink">کمبود موجودی</h2>
            <Link href="/inventory" className="btn-ghost text-xs">
              جزئیات
            </Link>
          </div>
          <p className="mb-3 text-xs text-muted">
            SKU:{" "}
            {data ? new Intl.NumberFormat("fa-IR").format(data.inventory.skuCount) : "—"} · کم:{" "}
            {data ? new Intl.NumberFormat("fa-IR").format(data.inventory.lowStock) : "—"} · صفر:{" "}
            {data ? new Intl.NumberFormat("fa-IR").format(data.inventory.outOfStock) : "—"}
          </p>
          {!loading && !(data?.inventory.lowStockItems.length ?? 0) ? (
            <p className="text-sm text-muted">مورد کمبودی نیست.</p>
          ) : (
            <ul className="divide-y divide-line text-sm">
              {(data?.inventory.lowStockItems ?? []).map((item) => (
                <li key={item.sku} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-ink">{item.productName}</p>
                    <p className="font-mono text-[11px] text-muted" dir="ltr">
                      {item.sku}
                    </p>
                  </div>
                  <span
                    className={
                      item.available <= 0 ? "text-red-700" : "text-amber-800"
                    }
                  >
                    {new Intl.NumberFormat("fa-IR").format(item.available)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
