"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Boxes,
  FolderKanban,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Users,
  FileText,
  X,
  ExternalLink,
  BarChart3,
  MessageSquare,
  Truck,
  Warehouse,
} from "lucide-react";
import { clearAdminToken, getAdminToken } from "@/lib/api";

type NavItem = { href: string; label: string; icon: React.ReactNode };
type NavGroup = { label?: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    items: [{ href: "/", label: "داشبورد", icon: <LayoutDashboard className="h-4 w-4" /> }],
  },
  {
    label: "محتوای سایت",
    items: [
      { href: "/cms", label: "بخش‌ها", icon: <FileText className="h-4 w-4" /> },
      { href: "/cms/pages", label: "برگه‌ها", icon: <FileText className="h-4 w-4" /> },
    ],
  },
  {
    items: [
      { href: "/products", label: "محصولات", icon: <Package className="h-4 w-4" /> },
      { href: "/suppliers", label: "تأمین‌کنندگان", icon: <Truck className="h-4 w-4" /> },
      { href: "/inventory", label: "موجودی", icon: <Warehouse className="h-4 w-4" /> },
      { href: "/collections", label: "مجموعه‌ها", icon: <Boxes className="h-4 w-4" /> },
      { href: "/categories", label: "دسته‌ها", icon: <Boxes className="h-4 w-4" /> },
      { href: "/projects", label: "پروژه‌ها", icon: <FolderKanban className="h-4 w-4" /> },
      { href: "/media", label: "رسانه", icon: <ImageIcon className="h-4 w-4" /> },
      { href: "/orders", label: "سفارش‌ها", icon: <ShoppingBag className="h-4 w-4" /> },
      { href: "/leads", label: "مشتریان", icon: <MessageSquare className="h-4 w-4" /> },
      { href: "/discounts", label: "تخفیف‌ها", icon: <Percent className="h-4 w-4" /> },
      { href: "/users", label: "کاربران و نقش‌ها", icon: <Users className="h-4 w-4" /> },
      { href: "/reports", label: "گزارش‌ها", icon: <BarChart3 className="h-4 w-4" /> },
      { href: "/settings", label: "تنظیمات", icon: <Settings className="h-4 w-4" /> },
    ],
  },
];

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(pathname === "/login");
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  if (pathname === "/login") return <>{children}</>;
  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted">
        در حال بررسی ورود…
      </div>
    );
  }

  function NavBody() {
    return (
      <>
        <div className="border-b border-white/10 px-5 py-6">
          <p className="font-display text-lg tracking-[0.2em] text-gold">ROSE</p>
          <p className="mt-0.5 text-[0.65rem] tracking-[0.35em] text-white/55">LIGHTING</p>
          <p className="mt-3 text-xs text-white/40">پنل مدیریت</p>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
          {navGroups.map((group, gi) => (
            <div key={gi} className="space-y-1">
              {group.label ? (
                <p className="mb-2 px-3 text-[0.65rem] tracking-wide text-white/35">{group.label}</p>
              ) : null}
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                      active
                        ? "bg-white/10 text-white"
                        : "text-white/65 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className={active ? "text-gold" : "text-white/45"}>{item.icon}</span>
                    <span className="flex-1 text-right">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 px-3 py-4">
          <a
            href={SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-sm text-white/65 hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4 text-white/45" />
            <span className="flex-1 text-right">مشاهده سایت</span>
          </a>
          <button
            type="button"
            onClick={() => {
              clearAdminToken();
              router.replace("/login");
            }}
            className="flex w-full items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-sm text-white/65 hover:bg-white/5 hover:text-white"
          >
            <LogOut className="h-4 w-4 text-white/45" />
            <span className="flex-1 text-right">خروج</span>
          </button>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-canvas md:flex" dir="rtl">
      {/* Desktop sidebar — first in DOM sits on the right under dir=rtl */}
      <aside
        className="hidden w-[var(--sidebar-width)] shrink-0 flex-col text-white md:flex"
        style={{ background: "var(--color-brand-gradient)" }}
      >
        <NavBody />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="بستن منو"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setDrawerOpen(false)}
          />
          <aside
            className="absolute inset-y-0 right-0 flex w-[min(18rem,88vw)] flex-col text-white shadow-soft"
            style={{ background: "var(--color-brand-gradient)" }}
          >
            <button
              type="button"
              className="absolute left-3 top-4 rounded-lg p-2 text-white/70"
              onClick={() => setDrawerOpen(false)}
              aria-label="بستن"
            >
              <X className="h-5 w-5" />
            </button>
            <NavBody />
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper/90 px-4 py-3 backdrop-blur md:px-8">
          <button
            type="button"
            className="rounded-lg border border-line p-2 text-ink md:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label="منو"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden text-sm text-muted md:block">رز لایتینگ · مدیریت محتوا</div>
          <div className="flex items-center gap-3">
            <div className="text-right text-sm leading-tight">
              <p className="font-medium text-ink">مدیر سیستم</p>
              <p className="text-xs text-muted">Admin Rose</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-950 text-xs text-gold">
              RL
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
