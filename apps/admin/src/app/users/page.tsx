"use client";

import { type FormEvent, useEffect, useState } from "react";
import {
  api,
  type UserColleagueFilter,
  type UserPurchaseFilter,
  type UserReportRow,
} from "@/lib/api";

function formatFaDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function UsersPage() {
  const [rows, setRows] = useState<UserReportRow[]>([]);
  const [purchase, setPurchase] = useState<UserPurchaseFilter>("all");
  const [colleague, setColleague] = useState<UserColleagueFilter>("all");
  const [q, setQ] = useState("");
  const [appliedPurchase, setAppliedPurchase] = useState<UserPurchaseFilter>("all");
  const [appliedColleague, setAppliedColleague] = useState<UserColleagueFilter>("all");
  const [appliedQ, setAppliedQ] = useState("");
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  async function load(opts?: { append?: boolean; cursor?: string | null }) {
    const append = opts?.append ?? false;
    if (append) setLoadingMore(true);
    else {
      setLoading(true);
      setError("");
    }
    try {
      const res = await api.listUsers({
        purchase: appliedPurchase,
        colleague: appliedColleague,
        q: appliedQ || undefined,
        cursor: opts?.cursor ?? undefined,
      });
      setRows((prev) => (append ? [...prev, ...(res.data ?? [])] : (res.data ?? [])));
      setNextCursor(res.meta?.nextCursor ?? null);
      setHasMore(Boolean(res.meta?.hasMore));
    } catch {
      if (!append) {
        setRows([]);
        setError("بارگذاری کاربران ناموفق بود.");
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload when applied filters change
  }, [appliedPurchase, appliedColleague, appliedQ]);

  function onApply(e: FormEvent) {
    e.preventDefault();
    setAppliedPurchase(purchase);
    setAppliedColleague(colleague);
    setAppliedQ(q.trim());
  }

  async function onColleagueChange(id: string, isColleague: boolean) {
    setUpdatingId(id);
    setActionMessage("");
    try {
      const updated = await api.updateUser(id, { isColleague });
      setRows((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, isColleague: updated.isColleague } : row,
        ),
      );
    } catch {
      setActionMessage("به‌روزرسانی نوع کاربر ناموفق بود.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">کاربران</h1>
      <p className="mt-1 text-sm text-muted">گزارش ورود و خرید</p>

      <form
        onSubmit={onApply}
        className="mt-6 flex flex-wrap items-end gap-3 border border-line bg-white p-4"
      >
        <label className="flex min-w-[10rem] flex-col gap-1 text-sm">
          <span className="text-muted">خرید</span>
          <select
            className="border border-line bg-white px-3 py-2"
            value={purchase}
            onChange={(e) => setPurchase(e.target.value as UserPurchaseFilter)}
          >
            <option value="all">همه</option>
            <option value="yes">خرید کرده</option>
            <option value="no">خرید نکرده</option>
          </select>
        </label>
        <label className="flex min-w-[10rem] flex-col gap-1 text-sm">
          <span className="text-muted">نوع کاربر</span>
          <select
            className="border border-line bg-white px-3 py-2"
            value={colleague}
            onChange={(e) => setColleague(e.target.value as UserColleagueFilter)}
          >
            <option value="all">همه</option>
            <option value="yes">همکار</option>
            <option value="no">غیرهمکار</option>
          </select>
        </label>
        <label className="flex min-w-[14rem] flex-1 flex-col gap-1 text-sm">
          <span className="text-muted">جستجو</span>
          <input
            className="border border-line bg-white px-3 py-2"
            placeholder="موبایل یا نام"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            dir="ltr"
          />
        </label>
        <button
          type="submit"
          className="border border-ink bg-ink px-4 py-2 text-sm text-white disabled:opacity-60"
          disabled={loading}
        >
          اعمال فیلتر
        </button>
      </form>

      {loading ? <p className="mt-8 text-sm text-muted">در حال بارگذاری…</p> : null}
      {error ? <p className="mt-8 text-sm text-muted">{error}</p> : null}
      {actionMessage ? <p className="mt-4 text-sm text-muted">{actionMessage}</p> : null}

      {!loading && !error ? (
        <>
          <div className="mt-8 overflow-x-auto border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="px-4 py-3 text-right font-medium">نام</th>
                  <th className="px-4 py-3 text-right font-medium">موبایل</th>
                  <th className="px-4 py-3 text-right font-medium">آخرین ورود</th>
                  <th className="px-4 py-3 text-right font-medium">تعداد سفارش</th>
                  <th className="px-4 py-3 text-right font-medium">وضعیت خرید</th>
                  <th className="px-4 py-3 text-right font-medium">نوع کاربر</th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-muted">
                      کاربری یافت نشد.
                    </td>
                  </tr>
                ) : (
                  rows.map((u) => (
                    <tr key={u.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3">{u.displayName?.trim() || "—"}</td>
                      <td className="px-4 py-3" dir="ltr">
                        {u.phone}
                      </td>
                      <td className="px-4 py-3" dir="ltr">
                        {formatFaDate(u.lastLoginAt)}
                      </td>
                      <td className="px-4 py-3">
                        {new Intl.NumberFormat("fa-IR").format(u.orderCount)}
                      </td>
                      <td className="px-4 py-3">
                        {u.hasPurchased ? "خرید کرده" : "خرید نکرده"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          className="border border-line bg-white px-2 py-1"
                          value={u.isColleague ? "yes" : "no"}
                          disabled={updatingId === u.id}
                          onChange={(e) =>
                            void onColleagueChange(u.id, e.target.value === "yes")
                          }
                        >
                          <option value="no">غیرهمکار</option>
                          <option value="yes">همکار</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {hasMore && nextCursor ? (
            <button
              type="button"
              className="mt-4 border border-line bg-white px-4 py-2 text-sm disabled:opacity-60"
              disabled={loadingMore}
              onClick={() => void load({ append: true, cursor: nextCursor })}
            >
              {loadingMore ? "در حال بارگذاری…" : "بارگذاری بیشتر"}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
