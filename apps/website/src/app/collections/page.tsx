import { CollectionsClient } from "./CollectionsClient";
import { Reveal } from "@/components/ui/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "مجموعه محصولات",
  description:
    "لوستر، دیوارکوب، چراغ خطی و آباژور — مجموعه کامل روشنایی لوکس رز لایتینگ با امکان فیلتر بر اساس سبک، مبدأ و قیمت.",
  path: "/collections",
});

type Props = { searchParams: Promise<{ collection?: string }> };

export default async function CollectionsPage({ searchParams }: Props) {
  const { collection } = await searchParams;

  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell">
        <Reveal>
          <div className="grid gap-8 border-b border-line pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="eyebrow font-display">THE COLLECTION</p>
              <h1 className="mt-5 max-w-xl text-display-1 font-light text-ink">
                گالری روشنایی رز
              </h1>
            </div>
            <p className="text-body leading-8 text-mist">
              مجموعه‌ای محدود و انتخاب‌شده از لوستر، دیوارکوب، نور خطی و آباژور. هر قطعه بر اساس
              کیفیت متریال، رنگ نور و نسبتش با معماری فضا انتخاب شده است.
            </p>
          </div>
        </Reveal>

        <div className="mt-14">
          <CollectionsClient initialCollection={collection ?? "all"} />
        </div>
      </div>
    </div>
  );
}
