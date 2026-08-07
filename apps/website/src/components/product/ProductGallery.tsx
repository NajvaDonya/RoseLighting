"use client";

import { useState } from "react";
import { LuxeImage } from "@/components/ui/LuxeImage";
import type { ShowroomImage } from "@/data/types";

export type ProductGalleryProps = {
  images: ShowroomImage[];
  /** Ready for real galleries: pass several photos and thumbnails appear automatically. */
  className?: string;
};

export function ProductGallery({ images, className = "" }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  if (!active) return null;

  return (
    <div className={className}>
      <LuxeImage
        src={active.src}
        alt={active.alt}
        focalPoint={active.focalPoint}
        aspect="portrait"
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />

      {images.length > 1 ? (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={image.alt}
              aria-pressed={index === activeIndex}
              className={[
                "overflow-hidden rounded-card border transition-all duration-500 ease-luxe",
                index === activeIndex ? "border-gold" : "border-line hover:border-line-gold",
              ].join(" ")}
            >
              <LuxeImage
                src={image.src}
                alt={image.alt}
                focalPoint={image.focalPoint}
                aspect="square"
                sizes="120px"
                rounded="rounded-none"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
