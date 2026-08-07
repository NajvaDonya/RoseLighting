import { CategoryCard } from "@/components/CategoryCard";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ScrollRail } from "@/components/ui/ScrollRail";
import { SectionHeading } from "./SectionHeading";
import { collections } from "@/data/showroom";

export type CollectionSectionProps = {
  /** `rail` pins the section and scrubs the collections sideways; `grid` stacks them. */
  variant?: "grid" | "rail";
};

export function CollectionSection({ variant = "grid" }: CollectionSectionProps) {
  return (
    <section id="collections" className="section-y bg-paper">
      <div className="shell">
        <SectionHeading
          eyebrow="COLLECTIONS"
          title="مجموعه‌هایی برای هر لایه از نور"
          description="از لوسترهای شاخص تا نور خطی و دیوارکوب؛ هر مجموعه برای نقشی متفاوت در فضا انتخاب شده است."
          action={{ href: "/collections", label: "مشاهده همه محصولات" }}
        />

        {variant === "rail" ? (
          <ScrollRail className="mt-16" trackClassName="gap-8 lg:gap-10">
            {collections.map((collection) => (
              <div
                key={collection.slug}
                className="w-[min(82vw,24rem)] shrink-0 lg:w-[clamp(22rem,34vw,30rem)]"
              >
                <CategoryCard
                  collection={collection}
                  aspect="editorial"
                  sizes="(max-width: 1024px) 82vw, 30rem"
                />
              </div>
            ))}
          </ScrollRail>
        ) : (
          <RevealGroup className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {collections.map((collection) => (
              <RevealItem key={collection.slug}>
                <CategoryCard collection={collection} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
}
