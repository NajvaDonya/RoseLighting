import type { Metadata } from "next";
import { Cormorant_Garamond, Vazirmatn } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const sans = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = buildMetadata({
  title: "Rose Lighting",
  description: "فروشگاه لوکس روشنایی رز — چراغ‌ها و لوسترهای طراحی‌شده برای فضاهای ماندگار.",
  path: "/",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-canvas font-sans text-ink antialiased">
        <SmoothScroll>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
