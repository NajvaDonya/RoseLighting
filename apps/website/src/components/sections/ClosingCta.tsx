import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function ClosingCta() {
  return (
    <section className="bg-paper pb-24 pt-4 md:pb-32">
      <div className="shell">
        <Reveal>
          <div className="rounded-panel border border-line bg-canvas px-6 py-16 text-center md:px-16 md:py-20">
            <p className="eyebrow font-display">VISIT THE SHOWROOM</p>
            <h2 className="mx-auto mt-5 max-w-2xl text-display-2 font-medium leading-tight text-ink">
              نور مناسب را از نزدیک ببینید
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-body leading-8 text-mist">
              برای مشاوره انتخاب روشنایی پروژه یا بازدید از گالری، وقت بگیرید؛ همکاران ما همراه شما
              خواهند بود.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center justify-center rounded-full px-9 py-4 text-body-sm font-medium text-canvas shadow-luxe transition-transform duration-700 ease-luxe hover:-translate-y-0.5"
                style={{ background: "var(--color-brand-gradient)" }}
              >
                مشاهده محصولات
              </Link>
              <Link
                href="/account"
                className="inline-flex items-center justify-center rounded-full border border-line-gold px-9 py-4 text-body-sm text-ink transition-colors duration-700 ease-luxe hover:bg-sand"
              >
                درخواست مشاوره
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
