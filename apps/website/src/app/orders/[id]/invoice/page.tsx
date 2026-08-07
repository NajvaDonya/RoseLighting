"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getApiBaseUrl } from "@/lib/api";

export default function OrderInvoicePage() {
  const params = useParams<{ id: string }>();
  const [html, setHtml] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("rcp_access_token");
    if (!token) {
      setError("برای مشاهده فاکتور وارد شوید.");
      setLoading(false);
      return;
    }
    fetch(`${getApiBaseUrl()}/orders/${encodeURIComponent(params.id)}/invoice`, {
      headers: { Authorization: `Bearer ${token}`, "Accept-Language": "fa" },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((raw) => {
        const match = raw.match(/<body[^>]*>([\s\S]*)<\/body>/i);
        setHtml(match ? match[1] : raw);
      })
      .catch(() => setError("بارگذاری فاکتور ناموفق بود."))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) return <p className="mx-auto max-w-2xl px-6 py-28 text-mist">در حال بارگذاری…</p>;
  if (error) return <p className="mx-auto max-w-2xl px-6 py-28 text-mist">{error}</p>;

  return (
    <div
      className="mx-auto max-w-3xl bg-white px-6 py-10 text-ink"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
