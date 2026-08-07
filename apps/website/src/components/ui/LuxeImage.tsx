"use client";

import Image from "next/image";
import { useState } from "react";

export type FocalPoint = { x: number; y: number };

export type LuxeAspect = "portrait" | "tall" | "square" | "editorial" | "wide" | "cinema" | "fill";

export type LuxeImageProps = {
  src: string;
  alt: string;
  /** Percentage-based focal point so real photography can be re-cropped without layout changes. */
  focalPoint?: FocalPoint;
  aspect?: LuxeAspect;
  sizes?: string;
  priority?: boolean;
  overlay?: "none" | "soft" | "bottom" | "veil";
  hoverZoom?: boolean;
  rounded?: string;
  className?: string;
  imageClassName?: string;
};

const aspectClass: Record<LuxeAspect, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
  editorial: "aspect-[3/2]",
  wide: "aspect-[16/9]",
  cinema: "aspect-[21/9]",
  fill: "h-full w-full",
};

const overlayClass: Record<NonNullable<LuxeImageProps["overlay"]>, string> = {
  none: "",
  soft: "bg-[linear-gradient(180deg,rgba(2,26,36,0.06),rgba(2,26,36,0.18))]",
  bottom: "bg-[linear-gradient(180deg,rgba(2,26,36,0)_35%,rgba(2,26,36,0.62)_100%)]",
  veil: "bg-[linear-gradient(120deg,rgba(2,26,36,0.55),rgba(2,26,36,0.2)_55%,rgba(2,26,36,0.05))]",
};

export function LuxeImage({
  src,
  alt,
  focalPoint = { x: 50, y: 50 },
  aspect = "portrait",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
  priority = false,
  overlay = "none",
  hoverZoom = false,
  rounded = "rounded-image",
  className = "",
  imageClassName = "",
}: LuxeImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-sand ${aspectClass[aspect]} ${rounded} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        style={{ objectPosition: `${focalPoint.x}% ${focalPoint.y}%` }}
        className={[
          "object-cover transition-[opacity,transform] duration-900 ease-luxe motion-reduce:transition-none",
          loaded ? "scale-100 opacity-100" : "scale-105 opacity-0",
          hoverZoom ? "group-hover:scale-[1.04]" : "",
          imageClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      />
      {overlay !== "none" ? (
        <div aria-hidden className={`pointer-events-none absolute inset-0 ${overlayClass[overlay]}`} />
      ) : null}
    </div>
  );
}
