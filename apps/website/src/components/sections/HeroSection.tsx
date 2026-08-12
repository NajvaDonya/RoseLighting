"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { LuxeImage } from "@/components/ui/LuxeImage";
import { EASE_LUXE } from "@/components/ui/Reveal";
import { heroImage } from "@/data/showroom";

const defaultHeadingLines = ["نور، به‌مثابه", "جواهرِ فضا"];

export type HeroContent = {
  eyebrow?: string;
  headlineLines?: string[];
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl?: string;
  mobileImageUrl?: string;
};

export function HeroSection({ content }: { content?: HeroContent }) {
  const headingLines = content?.headlineLines?.length
    ? content.headlineLines
    : defaultHeadingLines;
  const eyebrow = content?.eyebrow ?? "ROSE LIGHTING — MILANO EDIT";
  const subcopy =
    content?.subcopy ??
    "گالری روشنایی رز؛ جایی برای انتخاب لوستر و چراغ‌هایی که فضا را نه فقط روشن، بلکه تعریف می‌کنند.";
  const ctaLabel = content?.ctaLabel ?? "ورود به گالری";
  const ctaHref = content?.ctaHref ?? "/collections";
  const secondaryCtaLabel = content?.secondaryCtaLabel ?? "مشاهده مجموعه‌ها";
  const secondaryCtaHref = content?.secondaryCtaHref ?? "#collections";
  const imageSrc = content?.imageUrl || heroImage.src;
  const imageAlt = heroImage.alt;

  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[38rem] w-full overflow-hidden">
      <motion.div
        style={reduced ? undefined : { y: imageY }}
        className="absolute inset-0 h-[118%] will-change-transform"
      >
        <LuxeImage
          src={imageSrc}
          alt={imageAlt}
          focalPoint={heroImage.focalPoint}
          aspect="fill"
          sizes="100vw"
          priority
          rounded="rounded-none"
          className="h-full"
        />
      </motion.div>

      {/* Darkens the right side, where the RTL headline sits. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(260deg,rgba(2,26,36,0.72)_0%,rgba(2,26,36,0.5)_38%,rgba(2,26,36,0.2)_68%,rgba(2,26,36,0.06)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,26,36,0.34)_0%,transparent_28%,transparent_72%,rgba(2,26,36,0.38)_100%)]"
      />

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full items-center"
      >
        <div className="shell w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: EASE_LUXE }}
              className="eyebrow font-display text-canvas/70"
            >
              {eyebrow}
            </motion.p>

            <h1 className="mt-6 text-display-xl font-light leading-[1.18] text-canvas">
              {headingLines.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.2, delay: 0.25 + index * 0.12, ease: EASE_LUXE }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: EASE_LUXE }}
              className="mt-7 max-w-lg text-body-lg text-canvas/78"
            >
              {subcopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.85, ease: EASE_LUXE }}
              className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
            >
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center rounded-full bg-canvas px-9 py-4 text-body-sm font-medium text-teal-900 transition-all duration-700 ease-luxe hover:-translate-y-0.5 hover:bg-white"
              >
                {ctaLabel}
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-canvas/35 px-9 py-4 text-body-sm text-canvas transition-all duration-700 ease-luxe hover:border-gold hover:text-gold"
              >
                {secondaryCtaLabel}
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.2 }}
        className="absolute inset-x-0 bottom-8 z-10"
      >
        <div className="shell flex items-center justify-between text-[0.65rem] tracking-brand text-canvas/60">
          <span dir="ltr">SCROLL</span>
          <span className="mx-6 h-px flex-1 bg-canvas/20" />
          <span dir="ltr">EST. TEHRAN</span>
        </div>
      </motion.div>
    </section>
  );
}
