"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { api, saveAdminTokens } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function requestOtp(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      await api.requestOtp(phone);
      setStep("code");
      setMessage("کد ارسال شد.");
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
      const tokens = await api.verifyOtp(phone, code);
      saveAdminTokens(tokens);
      router.push("/products");
    } catch {
      setMessage("تأیید کد ناموفق بود.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-md border border-line bg-white p-8">
        <p className="brand-logo text-xs font-semibold tracking-wide">رز لایتینگ</p>
        <h1 className="mt-2 text-2xl font-semibold">ورود مدیر</h1>
        <p className="mt-2 text-sm text-muted">شماره موبایل و کد یک‌بارمصرف را وارد کنید.</p>

        {step === "phone" ? (
          <form onSubmit={requestOtp} className="mt-8 space-y-4">
            <label className="block space-y-1 text-sm">
              <span>موبایل</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                dir="ltr"
                className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ink px-4 py-2.5 text-sm text-white disabled:opacity-60"
            >
              دریافت کد
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="mt-8 space-y-4">
            <label className="block space-y-1 text-sm">
              <span>کد</span>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                dir="ltr"
                className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ink px-4 py-2.5 text-sm text-white disabled:opacity-60"
            >
              ورود
            </button>
          </form>
        )}

        {message ? <p className="mt-4 text-sm text-muted">{message}</p> : null}
      </div>
    </div>
  );
}
