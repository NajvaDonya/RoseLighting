import Link from "next/link";
import { LuxeImage, type LuxeAspect } from "@/components/ui/LuxeImage";
import type { ShowroomCollection } from "@/data/types";

export type CategoryCardProps = {
  collection: ShowroomCollection;
  aspect?: LuxeAspect;
  sizes?: string;
};

export function CategoryCard({
  collection,
  aspect = "tall",
  sizes = "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw",
}: CategoryCardProps) {
  return (
    <Link href={`/categories/${collection.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-image">
        <LuxeImage
          src={collection.image.src}
          alt={collection.image.alt}
          focalPoint={collection.image.focalPoint}
          aspect={aspect}
          sizes={sizes}
          overlay="bottom"
          hoverZoom
        />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="font-display text-[0.7rem] tracking-brand text-canvas/70">
            {collection.latin}
          </p>
          <h3 className="mt-1.5 text-display-3 font-medium text-canvas">{collection.title}</h3>
          <div className="mt-3 h-px w-10 origin-right bg-gold transition-all duration-700 ease-luxe group-hover:w-20" />
        </div>
      </div>
      <p className="mt-5 text-body-sm leading-7 text-mist">{collection.description}</p>
    </Link>
  );
}
