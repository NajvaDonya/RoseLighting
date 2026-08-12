import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { AddToWishlistButton } from "@/components/AddToWishlistButton";
import { ProductGallery } from "@/components/product/ProductGallery";
import { Reveal } from "@/components/ui/Reveal";
import { findShowroomProduct, showroomProductToDetail } from "@/data/adapters";
import { fallbackProductImage } from "@/data/showroom";
import { api, formatMoney, type ProductDetail } from "@/lib/api";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/**
 * Real catalogue data wins when the API can answer; otherwise the showroom mock
 * keeps the page fully designed so the UI is never blocked on the backend.
 */
async function loadProduct(slug: string): Promise<ProductDetail> {
  const fromApi = await api.getProduct(slug).catch(() => null);
  if (fromApi) return fromApi;

  const mock = findShowroomProduct(slug);
  if (!mock) notFound();
  return showroomProductToDetail(mock);
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  return buildMetadata({
    title: product.name,
    description: product.description?.slice(0, 160) || `محصول ${slug}`,
    path: `/products/${slug}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await loadProduct(slug);
  const variantId = product.variants?.[0]?.id;

  // The showroom entry carries a hand-set focal point, so prefer it when present.
  const showroom = findShowroomProduct(slug);
  const galleryImages = showroom
    ? [showroom.image]
    : [
        {
          src: product.imageUrl ?? fallbackProductImage.src,
          alt: product.imageUrl ? product.name : fallbackProductImage.alt,
          focalPoint: fallbackProductImage.focalPoint,
        },
      ];

  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell">
        <Reveal>
          <nav className="flex items-center gap-2 text-body-sm text-mist">
            <Link href="/collections" className="transition hover:text-ink">
              گالری
            </Link>
            {product.category ? (
              <>
                <span aria-hidden>/</span>
                <Link
                  href={`/categories/${product.category.slug}`}
                  className="transition hover:text-ink"
                >
                  {product.category.name}
                </Link>
              </>
            ) : null}
          </nav>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ProductGallery images={galleryImages} />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow font-display">{product.category?.name ?? "PRODUCT"}</p>
            <h1 className="mt-5 text-display-1 font-light text-ink">{product.name}</h1>
            <p className="mt-5 text-display-3 font-medium text-ink">
              {formatMoney(product.price ?? product.variants?.[0]?.price)}
            </p>

            <div className="rule-gold my-9" />

            <p className="text-body leading-8 text-mist">{product.description}</p>

            {product.attributes ? (
              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <dt className="eyebrow text-[0.65rem]">دسته</dt>
                  <dd className="mt-2 text-body-sm text-ink">{product.attributes.family}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[0.65rem]">نوع</dt>
                  <dd className="mt-2 text-body-sm text-ink">{product.attributes.style}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[0.65rem]">مبدأ</dt>
                  <dd className="mt-2 text-body-sm text-ink">{product.attributes.origin}</dd>
                </div>
              </dl>
            ) : null}

            <div className="mt-10 flex flex-col gap-4">
              <AddToCartButton variantId={variantId} />
              <AddToWishlistButton productId={product.id} />
            </div>
          </Reveal>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.imageUrl ? [product.imageUrl] : undefined,
            sku: product.variants?.[0]?.sku,
            offers: {
              "@type": "Offer",
              url: absoluteUrl(`/products/${product.slug}`),
              priceCurrency: product.price?.currency ?? "IRR",
              price: product.price?.amountMinor ?? product.variants?.[0]?.price?.amountMinor,
              availability: "https://schema.org/InStock",
            },
          }),
        }}
      />
    </div>
  );
}
