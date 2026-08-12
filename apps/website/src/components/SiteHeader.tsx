"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/collections", label: "مجموعه‌ها" },
  { href: "/search", label: "جستجو" },
  { href: "/wishlist", label: "علاقه‌مندی‌ها" },
  { href: "/contact", label: "تماس" },
  { href: "/cart", label: "سبد خرید" },
  { href: "/account", label: "حساب کاربری" },
];

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [condensed, setCondensed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (value) => {
    setCondensed(value > 32);
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-700 ease-luxe",
        condensed
          ? "border-b border-line bg-canvas/85 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div
        className={[
          "shell flex items-center justify-between transition-[padding] duration-700 ease-luxe",
          condensed ? "py-3.5" : "py-6",
        ].join(" ")}
      >
        <Link href="/" className="group flex flex-col leading-none">
          <span className="brand-logo font-display text-lg tracking-brand">ROSE</span>
          <span className="mt-0.5 text-[0.6rem] tracking-brand text-mist transition group-hover:text-ink">
            LIGHTING
          </span>
        </Link>

        <nav className="hidden items-center gap-9 text-body-sm text-ink-soft md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "relative py-1 transition-colors duration-500 ease-luxe hover:text-ink",
                  "after:absolute after:-bottom-0.5 after:right-0 after:h-px after:bg-gold after:transition-all after:duration-500 after:ease-luxe hover:after:w-full",
                  active ? "text-ink after:w-full" : "after:w-0",
                ].join(" ")}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-6 bg-ink transition-transform duration-500 ease-luxe ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-ink transition-transform duration-500 ease-luxe ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-canvas/95 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex flex-col py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="border-b border-line py-3.5 text-body-sm text-ink-soft last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
