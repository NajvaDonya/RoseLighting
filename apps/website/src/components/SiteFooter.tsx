import Link from "next/link";
import { collections } from "@/data/showroom";

const service = [
  { href: "/collections", label: "همه محصولات" },
  { href: "/search", label: "جستجو" },
  { href: "/wishlist", label: "علاقه‌مندی‌ها" },
  { href: "/contact", label: "تماس و مشاوره" },
  { href: "/account", label: "حساب کاربری" },
  { href: "/cart", label: "سبد خرید" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="brand-logo font-display text-2xl tracking-brand">ROSE LIGHTING</p>
            <p className="mt-5 max-w-xs text-body-sm leading-8 text-mist">
              گالری روشنایی لوکس؛ انتخاب لوستر و چراغ برای خانه‌ها و پروژه‌هایی که ظرافت نور در
              آن‌ها اهمیت دارد.
            </p>
          </div>

          <div>
            <p className="eyebrow">COLLECTIONS</p>
            <ul className="mt-5 space-y-3 text-body-sm text-ink-soft">
              {collections.map((collection) => (
                <li key={collection.slug}>
                  <Link
                    href={`/categories/${collection.slug}`}
                    className="transition-colors duration-500 hover:text-gold-deep"
                  >
                    {collection.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">SERVICE</p>
            <ul className="mt-5 space-y-3 text-body-sm text-ink-soft">
              {service.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-500 hover:text-gold-deep"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">SHOWROOM</p>
            <p className="mt-5 text-body-sm leading-8 text-mist">
              تهران، خیابان ولیعصر
              <br />
              شنبه تا پنجشنبه، ۱۰ تا ۱۹
            </p>
            <p className="mt-4 font-display text-lg tracking-wide2 text-ink" dir="ltr">
              +98 21 0000 0000
            </p>
          </div>
        </div>

        <div className="rule-gold mt-14" />

        <div className="mt-6 flex flex-col gap-2 text-body-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Rose Lighting — طراحی نور برای فضاهای ماندگار</p>
          <p className="tracking-wide2" dir="ltr">
            Instagram · Pinterest · LinkedIn
          </p>
        </div>
      </div>
    </footer>
  );
}
