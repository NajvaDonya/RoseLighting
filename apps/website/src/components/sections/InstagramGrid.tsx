import { LuxeImage } from "@/components/ui/LuxeImage";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { socialPosts } from "@/data/showroom";

export function InstagramGrid() {
  return (
    <section className="section-y bg-canvas">
      <div className="shell">
        <SectionHeading
          eyebrow="@ROSELIGHTING"
          title="از نزدیک، در اینستاگرام"
          description="پروژه‌ها، جزئیات متریال و لحظه‌های نصب را دنبال کنید."
          align="center"
        />

        <RevealGroup className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {socialPosts.map((post) => (
            <RevealItem key={post.id}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer noopener"
                className="group block"
                aria-label={`${post.handle} — ${post.image.alt}`}
              >
                <div className="relative overflow-hidden rounded-card">
                  <LuxeImage
                    src={post.image.src}
                    alt={post.image.alt}
                    focalPoint={post.image.focalPoint}
                    aspect="square"
                    sizes="(max-width: 768px) 45vw, 16vw"
                    hoverZoom
                    rounded="rounded-card"
                  />
                  <div className="absolute inset-0 bg-teal-900/0 transition-colors duration-700 ease-luxe group-hover:bg-teal-900/25" />
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
