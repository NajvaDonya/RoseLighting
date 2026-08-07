import Link from "next/link";
import { LuxeImage } from "@/components/ui/LuxeImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { storyImage } from "@/data/showroom";

const pillars = [
  { value: "۱۲+", label: "سال تجربه در روشنایی لوکس" },
  { value: "۴۰۰+", label: "پروژه مسکونی و تجاری" },
  { value: "۹۰٪", label: "سفارش‌های تکراری مشتریان" },
];

export function StorySection() {
  return (
    <section className="section-y bg-paper">
      <div className="shell grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <Parallax strength={26}>
            <LuxeImage
              src={storyImage.src}
              alt={storyImage.alt}
              focalPoint={storyImage.focalPoint}
              aspect="editorial"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </Parallax>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow font-display">OUR STORY</p>
          <h2 className="mt-4 text-display-2 font-medium leading-tight text-ink">
            طراحی نور برای فضاهایی که باید به یاد بمانند
          </h2>
          <p className="mt-6 text-body leading-8 text-mist">
            رز لایتینگ از یک ایده ساده شروع شد: انتخاب روشنایی نباید به فهرستی از محصولات تقلیل پیدا
            کند. ما هر قطعه را بر اساس فرم، کیفیت متریال، رنگ نور و نسبت آن با معماری فضا انتخاب
            می‌کنیم.
          </p>
          <p className="mt-4 text-body leading-8 text-mist">
            نتیجه، مجموعه‌ای محدود اما دقیق است؛ از برنج مات و آلاباستر تا کریستال و شیشه اپال.
          </p>

          <div className="rule-gold my-10" />

          <dl className="grid grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <div key={pillar.label}>
                <dt className="text-display-3 font-medium text-ink">{pillar.value}</dt>
                <dd className="mt-2 text-body-sm leading-6 text-mist">{pillar.label}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/collections"
            className="mt-10 inline-flex items-center justify-center rounded-full border border-teal-900/25 px-8 py-3.5 text-body-sm text-ink transition-all duration-700 ease-luxe hover:-translate-y-0.5 hover:border-transparent hover:bg-teal-900 hover:text-canvas"
          >
            شروع انتخاب نور
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
