import Link from "next/link";
import { LuxeImage } from "@/components/ui/LuxeImage";
import type { ShowroomProduct } from "@/data/types";
import { formatMoney } from "@/lib/api";

export type ProductCardProps = {
  product: ShowroomProduct;
  priority?: boolean;
  sizes?: string;
};

export function ProductCard({
  product,
  priority = false,
  sizes = "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw",
}: ProductCardProps) {
  // API records can arrive without style/origin, so never render a bare separator.
  const meta = [product.style, product.origin].filter(Boolean).join(" · ");

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-image bg-paper">
        <LuxeImage
          src={product.image.src}
          alt={product.image.alt}
          focalPoint={product.image.focalPoint}
          aspect="portrait"
          sizes={sizes}
          priority={priority}
          hoverZoom
        />

        {product.badge ? (
          <span className="absolute right-4 top-4 rounded-full border border-line-gold bg-canvas/85 px-3 py-1 text-[0.65rem] tracking-wide2 text-gold-deep backdrop-blur">
            {product.badge}
          </span>
        ) : null}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 p-4 opacity-0 transition-all duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100">
          <span className="flex items-center justify-center rounded-full bg-canvas/92 py-3 text-body-sm text-ink backdrop-blur-md">
            مشاهده جزئیات
          </span>
        </div>
      </div>

      <div className="pt-5">
        {product.material ? (
          <p className="eyebrow text-[0.65rem]">{product.material}</p>
        ) : null}
        <h3 className="mt-2 text-display-3 font-medium text-ink transition-colors duration-500 group-hover:text-teal-600">
          {product.name}
        </h3>
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <p className="text-body-sm text-mist">{meta}</p>
          <p className="text-body-sm font-medium text-ink" dir="rtl">
            {formatMoney(product.price)}
          </p>
        </div>
        <div className="mt-4 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100" />
      </div>
    </Link>
  );
}
