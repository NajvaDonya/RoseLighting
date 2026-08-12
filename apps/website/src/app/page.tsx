import { ClosingCta } from "@/components/sections/ClosingCta";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { FeaturedShowcase } from "@/components/sections/FeaturedShowcase";
import { HeroSection, type HeroContent } from "@/components/sections/HeroSection";
import { InspirationGallery } from "@/components/sections/InspirationGallery";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { StorySection } from "@/components/sections/StorySection";
import { Testimonials } from "@/components/sections/Testimonials";
import { api } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Rose Lighting",
  description:
    "گالری روشنایی لوکس رز — لوستر، دیوارکوب، چراغ خطی و آباژورهایی که فضا را تعریف می‌کنند.",
  path: "/",
});

function heroFromCms(payload?: Record<string, unknown>): HeroContent | undefined {
  if (!payload || !Object.keys(payload).length) return undefined;
  const headline = typeof payload.headline === "string" ? payload.headline : undefined;
  const lines = Array.isArray(payload.headlineLines)
    ? payload.headlineLines.filter((line): line is string => typeof line === "string")
    : headline
      ? headline.split("\n").filter(Boolean)
      : undefined;
  return {
    eyebrow: typeof payload.eyebrow === "string" ? payload.eyebrow : undefined,
    headlineLines: lines,
    subcopy: typeof payload.subcopy === "string" ? payload.subcopy : undefined,
    ctaLabel: typeof payload.ctaLabel === "string" ? payload.ctaLabel : undefined,
    ctaHref: typeof payload.ctaHref === "string" ? payload.ctaHref : undefined,
    secondaryCtaLabel:
      typeof payload.secondaryCtaLabel === "string" ? payload.secondaryCtaLabel : undefined,
    secondaryCtaHref:
      typeof payload.secondaryCtaHref === "string" ? payload.secondaryCtaHref : undefined,
    imageUrl: typeof payload.imageUrl === "string" ? payload.imageUrl : undefined,
    mobileImageUrl: typeof payload.mobileImageUrl === "string" ? payload.mobileImageUrl : undefined,
  };
}

export default async function HomePage() {
  const cms = await api.getHomeCms().catch(() => null);
  const heroContent = heroFromCms(cms?.data?.hero);

  return (
    <div className="overflow-x-clip bg-canvas">
      <HeroSection content={heroContent} />
      <FeaturedShowcase />
      <CollectionSection variant="rail" />
      <InspirationGallery />
      <StorySection />
      <Testimonials />
      <InstagramGrid />
      <ClosingCta />
    </div>
  );
}
