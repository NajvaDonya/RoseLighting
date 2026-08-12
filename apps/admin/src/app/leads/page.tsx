"use client";

import { useEffect, useState } from "react";
import { api, formatAdminError, type Lead } from "@/lib/api";

const STATUS_FA: Record<string, string> = {
  NEW: "جدید",
  CONTACTED: "تماس گرفته‌شده",
  QUALIFIED: "واجد شرایط",
  CLOSED: "بسته",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function refresh(status?: string) {
    setLoading(true);
    setError("");
    try {
      const res = await api.listLeads(status || undefined);
      setLeads(res.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری درخواست‌ها ناموفق بود."));
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh(filter);
  }, [filter]);

  async function updateStatus(id: string, status: string) {
    setBusyId(id);
    try {
      const updated = await api.updateLead(id, { status });
      setLeads((prev) => prev.map((lead) => (lead.id === id ? updated : lead)));
    } catch (err) {
      setError(formatAdminError(err, "به‌روزرسانی وضعیت ناموفق بود."));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">درخواست‌های مشتریان</h1>
          <p className="mt-1 text-sm text-muted">تماس و مشاوره از وب‌سایت</p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded border border-line bg-white px-3 py-2 text-sm"
        >
          <option value="">همه وضعیت‌ها</option>
          {Object.entries(STATUS_FA).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </header>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      {!loading && !leads.length ? (
        <p className="text-sm text-muted">درخواستی ثبت نشده است.</p>
      ) : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="min-w-full text-sm">
            <thead className="bg-sand/40 text-muted">
              <tr>
                <th className="px-4 py-3 text-right font-medium">نام</th>
                <th className="px-4 py-3 text-right font-medium">تلفن</th>
                <th className="px-4 py-3 text-right font-medium">نوع</th>
                <th className="px-4 py-3 text-right font-medium">پیام</th>
                <th className="px-4 py-3 text-right font-medium">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-t border-line align-top">
                  <td className="px-4 py-3">{lead.name}</td>
                  <td className="px-4 py-3" dir="ltr">
                    {lead.phone}
                  </td>
                  <td className="px-4 py-3">{lead.type === "CONSULTATION" ? "مشاوره" : "تماس"}</td>
                  <td className="max-w-sm px-4 py-3 text-muted">{lead.message}</td>
                  <td className="px-4 py-3">
                    <select
                      value={lead.status}
                      disabled={busyId === lead.id}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                      className="rounded border border-line px-2 py-1"
                    >
                      {Object.entries(STATUS_FA).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
