"use client";

import type { HeroPayload } from "@/lib/cms-sections";

type Props = {
  payload: HeroPayload;
  device: "desktop" | "tablet" | "mobile";
};

/** Live preview approximating the public HeroSection (admin-safe, no Framer dependency). */
export function HeroPreview({ payload, device }: Props) {
  const width =
    device === "mobile" ? "max-w-[320px]" : device === "tablet" ? "max-w-[520px]" : "max-w-full";
  const lines =
    payload.headlineLines?.length
      ? payload.headlineLines
      : (payload.headline ?? "").split("\n").filter(Boolean);
  const align =
    payload.textAlign === "center"
      ? "text-center items-center"
      : payload.textAlign === "left"
        ? "text-left items-start"
        : "text-right items-end";
  const image = device === "mobile" && payload.mobileImageUrl ? payload.mobileImageUrl : payload.imageUrl;

  return (
    <div className={`mx-auto overflow-hidden rounded-2xl border border-line bg-teal-950 ${width}`}>
      <div className="relative aspect-[4/5] w-full sm:aspect-[16/10]">
        {image ? (
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-teal-950 via-teal-800 to-teal-600" />
        )}
        {payload.overlay !== false ? (
          <div className="absolute inset-0 bg-gradient-to-l from-teal-950/75 via-teal-950/45 to-transparent" />
        ) : null}
        <div className={`relative z-10 flex h-full flex-col justify-center p-6 sm:p-10 ${align}`}>
          <p className="text-[0.65rem] tracking-[0.2em] text-white/60">{payload.eyebrow}</p>
          <div className="mt-4 space-y-1">
            {lines.map((line) => (
              <p key={line} className="text-2xl font-light leading-snug text-white sm:text-3xl">
                {line}
              </p>
            ))}
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/75">{payload.subcopy}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-white px-5 py-2.5 text-xs text-teal-950">
              {payload.ctaLabel || "CTA"}
            </span>
            {payload.secondaryCtaLabel ? (
              <span className="rounded-full border border-white/40 px-5 py-2.5 text-xs text-white">
                {payload.secondaryCtaLabel}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
