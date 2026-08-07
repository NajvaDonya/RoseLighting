import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { AdminShell } from "@/components/AdminShell";
import "./globals.css";

const sans = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "پنل مدیریت رز لایتینگ",
  description: "پنل مدیریت فروشگاه رز لایتینگ",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={sans.variable}>
      <body className="font-sans antialiased">
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
