import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";
import { apiProductToShowroom, showroomProductsByCollection } from "@/data/adapters";
import { collections } from "@/data/showroom";
import { api, findCategoryName } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/**
 * Resolves a category from the API when it can answer and from the showroom
 * mock otherwise, so the page stays fully designed with no backend attached.
 */
async function loadCategoryPage(slug: string) {
  const collection = collections.find((entry) => entry.slug === slug);

  const apiName = await api
    .listCategories()
    .then((res) => findCategoryName(res.data ?? [], slug))
    .catch(() => undefined);

  const name = apiName ?? collection?.title;
  if (!name) notFound();

  const apiProducts = await api
    .listProducts(slug)
    .then((res) => res.data ?? [])
    .catch(() => []);

  const products = apiProducts.length
    ? apiProducts.map((product) => apiProductToShowroom(product, slug))
    : showroomProductsByCollection(slug);

  return { name, description: collection?.description, products };
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { name } = await loadCategoryPage(slug);
  return buildMetadata({
    title: name,
    description: `محصولات ${name} در گالری روشنایی رز لایتینگ`,
    path: `/categories/${slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const { name, description, products } = await loadCategoryPage(slug);

  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell">
        <Reveal>
          <div className="grid gap-8 border-b border-line pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow font-display">CATEGORY</p>
              <h1 className="mt-5 text-display-1 font-light text-ink">{name}</h1>
            </div>
            <p className="text-body leading-8 text-mist">
              {description ? `${description} ` : null}
              برای دیدن کل گالری به{" "}
              <Link href="/collections" className="text-gold-deep transition hover:text-ink">
                مجموعه محصولات
              </Link>{" "}
              سر بزنید.
            </p>
          </div>
        </Reveal>

        <div className="mt-16">
          <ProductGrid products={products} emptyMessage="محصولی در این دسته یافت نشد." />
        </div>
      </div>
    </div>
  );
}
