import Link from "next/link";
import { LuxeImage } from "@/components/ui/LuxeImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProducts } from "@/data/showroom";
import { formatMoney } from "@/lib/api";

export function FeaturedShowcase() {
  const [lead, ...rest] = featuredProducts;
  if (!lead) return null;

  return (
    <section className="section-y bg-canvas">
      <div className="shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow font-display">SIGNATURE PIECES</p>
              <h2 className="mt-4 text-display-2 font-medium text-ink">
                قطعاتی که فضا را تعریف می‌کنند
              </h2>
            </div>
            <p className="max-w-sm text-body-sm leading-8 text-mist">
              هر قطعه با توجه به فرم، رنگ نور و هماهنگی با معماری انتخاب شده است؛ نه صرفاً برای
              روشنایی، بلکه برای ساختن حس فضا.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-stretch">
          <Reveal>
            <Link href={`/products/${lead.slug}`} className="group relative block h-full">
              <div className="relative h-full overflow-hidden rounded-panel">
                <LuxeImage
                  src={lead.image.src}
                  alt={lead.image.alt}
                  focalPoint={lead.image.focalPoint}
                  aspect="tall"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  overlay="bottom"
                  hoverZoom
                  rounded="rounded-panel"
                  className="h-full min-h-[26rem]"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                  <p className="font-display text-[0.7rem] tracking-brand text-canvas/70">
                    {lead.material}
                  </p>
                  <h3 className="mt-2 max-w-md text-display-2 font-medium text-canvas">
                    {lead.name}
                  </h3>
                  <p className="mt-3 max-w-md text-body-sm leading-7 text-canvas/75">
                    {lead.description}
                  </p>
                  <p className="mt-5 text-body-sm text-gold">{formatMoney(lead.price)}</p>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((product, index) => (
              <Reveal key={product.id} delay={0.1 + index * 0.08}>
                <Link href={`/products/${product.slug}`} className="group block">
                  <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-[0.85fr_1fr] lg:items-center">
                    <Parallax strength={16}>
                      <LuxeImage
                        src={product.image.src}
                        alt={product.image.alt}
                        focalPoint={product.image.focalPoint}
                        aspect="portrait"
                        sizes="(max-width: 1024px) 45vw, 22vw"
                        hoverZoom
                      />
                    </Parallax>
                    <div>
                      <p className="eyebrow text-[0.65rem]">{product.style}</p>
                      <h3 className="mt-2 text-display-3 font-medium text-ink transition-colors duration-500 group-hover:text-teal-600">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-body-sm leading-7 text-mist">{product.description}</p>
                      <p className="mt-4 text-body-sm font-medium text-ink">
                        {formatMoney(product.price)}
                      </p>
                      <div className="mt-4 h-px w-12 origin-right bg-gold transition-all duration-700 ease-luxe group-hover:w-24" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
