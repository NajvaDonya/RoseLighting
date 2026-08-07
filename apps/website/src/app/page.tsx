import { ClosingCta } from "@/components/sections/ClosingCta";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { FeaturedShowcase } from "@/components/sections/FeaturedShowcase";
import { HeroSection } from "@/components/sections/HeroSection";
import { InspirationGallery } from "@/components/sections/InspirationGallery";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { StorySection } from "@/components/sections/StorySection";
import { Testimonials } from "@/components/sections/Testimonials";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Rose Lighting",
  description:
    "گالری روشنایی لوکس رز — لوستر، دیوارکوب، چراغ خطی و آباژورهایی که فضا را تعریف می‌کنند.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-canvas">
      <HeroSection />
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
