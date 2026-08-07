"use client";

import { type FormEvent, useState } from "react";
import { api } from "@/lib/api";
import { clearGuestKey, getGuestKey } from "@/lib/guest-cart";

export default function AccountPage() {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code" | "done">("phone");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestOtp(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await api.requestOtp(phone);
      setStep("code");
      setMessage("کد یک‌بارمصرف ارسال شد.");
    } catch {
      setMessage("ارسال کد ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const guestKey = getGuestKey();
      const tokens = await api.verifyOtp(phone, code, guestKey);
      localStorage.setItem("rcp_access_token", tokens.accessToken);
      if (tokens.refreshToken) localStorage.setItem("rcp_refresh_token", tokens.refreshToken);
      clearGuestKey();
      setStep("done");
      setMessage("ورود با موفقیت انجام شد.");
    } catch {
      setMessage("تأیید کد ناموفق بود.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-6 pb-24 pt-36 md:pt-44">
      <p className="eyebrow font-display">ACCOUNT</p>
      <h1 className="mt-4 text-display-1 font-light text-ink">حساب کاربری</h1>
      <p className="mt-4 text-body text-mist">ورود با شماره موبایل و کد یک‌بارمصرف.</p>

      {step === "phone" ? (
        <form onSubmit={requestOtp} className="mt-10 space-y-5">
          <label className="block space-y-2 text-sm">
            <span className="text-mist">شماره موبایل</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              inputMode="tel"
              dir="ltr"
              className="w-full rounded-card border border-line bg-white px-4 py-3 text-left text-ink outline-none focus:border-teal-600"
              placeholder="0912…"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full px-8 py-3.5 text-sm font-medium text-white shadow-luxe disabled:opacity-60"
            style={{ background: "var(--color-brand-gradient)" }}
          >
            {loading ? "در حال ارسال…" : "دریافت کد"}
          </button>
        </form>
      ) : null}

      {step === "code" ? (
        <form onSubmit={verifyOtp} className="mt-10 space-y-5">
          <label className="block space-y-2 text-sm">
            <span className="text-mist">کد تأیید</span>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              inputMode="numeric"
              dir="ltr"
              className="w-full rounded-card border border-line bg-white px-4 py-3 text-left text-ink outline-none focus:border-teal-600"
              placeholder="123456"
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-full px-8 py-3.5 text-sm font-medium text-white shadow-luxe disabled:opacity-60"
            style={{ background: "var(--color-brand-gradient)" }}
          >
            {loading ? "در حال تأیید…" : "ورود"}
          </button>
        </form>
      ) : null}

      {step === "done" ? (
        <p className="mt-10 text-mist">شما وارد شده‌اید و می‌توانید خرید را ادامه دهید.</p>
      ) : null}

      {message ? <p className="mt-6 text-sm text-mist">{message}</p> : null}
    </div>
  );
}
