"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearAdminToken, getAdminToken } from "@/lib/api";

const nav = [
  { href: "/products", label: "محصولات" },
  { href: "/suppliers", label: "تأمین‌کنندگان" },
  { href: "/categories", label: "دسته‌ها" },
  { href: "/orders", label: "سفارش‌ها" },
  { href: "/users", label: "کاربران" },
  { href: "/inventory", label: "موجودی" },
  { href: "/settings", label: "تنظیمات" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(pathname === "/login");

  useEffect(() => {
    if (pathname === "/login") {
      setReady(true);
      return;
    }
    if (!getAdminToken()) {
      router.replace("/login");
      return;
    }
    setReady(true);
  }, [pathname, router]);

  if (pathname === "/login") return <>{children}</>;
  if (!ready) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted">در حال بررسی ورود…</div>;
  }

  return (
    <div className="min-h-screen md:flex">
      <aside className="border-b border-line bg-white md:w-56 md:border-b-0 md:border-l">
        <div className="px-5 py-6">
          <p className="brand-logo text-xs font-semibold tracking-wide">رز لایتینگ</p>
          <p className="mt-1 text-sm text-muted">پنل مدیریت</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:flex-col md:overflow-visible">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded px-3 py-2 text-sm ${
                  active ? "bg-paper font-medium text-ink" : "text-muted hover:bg-paper hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/login"
            onClick={() => clearAdminToken()}
            className="mt-2 rounded px-3 py-2 text-sm text-muted hover:text-ink md:mt-6"
          >
            خروج / ورود
          </Link>
        </nav>
      </aside>
      <div className="flex-1 px-6 py-8 md:px-10">{children}</div>
    </div>
  );
}
