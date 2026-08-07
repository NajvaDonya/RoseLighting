import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 pb-24 pt-36">
      <p className="brand-logo font-display text-eyebrow tracking-brand">ROSE LIGHTING</p>
      <h1 className="mt-5 text-display-1 font-light text-ink">صفحه مورد نظر یافت نشد.</h1>
      <p className="mt-5 max-w-lg text-body leading-8 text-mist">
        آدرس واردشده وجود ندارد یا این صفحه دیگر در دسترس نیست.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex rounded-full px-8 py-3.5 text-body-sm font-medium text-canvas shadow-luxe transition-transform duration-700 ease-luxe hover:-translate-y-0.5"
          style={{ background: "var(--color-brand-gradient)" }}
        >
          بازگشت به خانه
        </Link>
        <Link
          href="/collections"
          className="inline-flex rounded-full border border-line-gold px-8 py-3.5 text-body-sm text-ink transition-colors duration-700 ease-luxe hover:bg-sand"
        >
          مشاهده گالری
        </Link>
      </div>
    </div>
  );
}
