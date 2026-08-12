"use client";

import { type FormEvent, useState } from "react";
import { api } from "@/lib/api";

export function ContactForm({
  productId,
  defaultType = "CONTACT",
}: {
  productId?: string;
  defaultType?: "CONTACT" | "CONSULTATION";
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"CONTACT" | "CONSULTATION">(defaultType);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      await api.createLead({
        type,
        name,
        phone,
        email: email || undefined,
        message,
        source: "website-contact",
        productId,
      });
      setStatus("ok");
      setFeedback("پیام شما ثبت شد. به‌زودی تماس می‌گیریم.");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("ارسال پیام ناموفق بود. دوباره تلاش کنید.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-[2rem] border border-line bg-paper p-8">
      <label className="block space-y-2 text-body-sm">
        <span>نوع درخواست</span>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "CONTACT" | "CONSULTATION")}
          className="w-full rounded-2xl border border-line bg-canvas px-4 py-3"
        >
          <option value="CONTACT">تماس عمومی</option>
          <option value="CONSULTATION">مشاوره طراحی</option>
        </select>
      </label>
      <label className="block space-y-2 text-body-sm">
        <span>نام</span>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl border border-line bg-canvas px-4 py-3"
        />
      </label>
      <label className="block space-y-2 text-body-sm">
        <span>تلفن</span>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          dir="ltr"
          className="w-full rounded-2xl border border-line bg-canvas px-4 py-3"
        />
      </label>
      <label className="block space-y-2 text-body-sm">
        <span>ایمیل (اختیاری)</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          dir="ltr"
          className="w-full rounded-2xl border border-line bg-canvas px-4 py-3"
        />
      </label>
      <label className="block space-y-2 text-body-sm">
        <span>پیام</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-2xl border border-line bg-canvas px-4 py-3"
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full px-8 py-4 text-body-sm text-canvas shadow-luxe disabled:opacity-60"
        style={{ background: "var(--color-brand-gradient)" }}
      >
        {status === "loading" ? "در حال ارسال…" : "ارسال درخواست"}
      </button>
      {feedback ? (
        <p className={`text-body-sm ${status === "ok" ? "text-gold-deep" : "text-mist"}`}>
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
