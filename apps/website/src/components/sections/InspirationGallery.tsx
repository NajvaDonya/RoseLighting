import { LuxeImage } from "@/components/ui/LuxeImage";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { inspiration } from "@/data/showroom";

export function InspirationGallery() {
  const [first, second, third] = inspiration;

  return (
    <section className="section-y bg-canvas">
      <div className="shell">
        <SectionHeading
          eyebrow="INTERIOR INSPIRATION"
          title="نور در فضاهای واقعی"
          description="نمونه‌هایی از فضاهایی که با انتخاب درست روشنایی، شخصیت تازه‌ای پیدا کرده‌اند."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {first ? (
            <Reveal className="lg:col-span-7">
              <figure className="group">
                <LuxeImage
                  src={first.image.src}
                  alt={first.image.alt}
                  focalPoint={first.image.focalPoint}
                  aspect="editorial"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  hoverZoom
                />
                <figcaption className="mt-5">
                  <p className="text-display-3 font-medium text-ink">{first.title}</p>
                  <p className="mt-2 text-body-sm leading-7 text-mist">{first.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}

          {second ? (
            <Reveal delay={0.1} className="lg:col-span-5">
              <figure className="group lg:pt-16">
                <Parallax strength={22}>
                  <LuxeImage
                    src={second.image.src}
                    alt={second.image.alt}
                    focalPoint={second.image.focalPoint}
                    aspect="tall"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    hoverZoom
                  />
                </Parallax>
                <figcaption className="mt-5">
                  <p className="text-display-3 font-medium text-ink">{second.title}</p>
                  <p className="mt-2 text-body-sm leading-7 text-mist">{second.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}

          {third ? (
            <Reveal delay={0.05} className="lg:col-span-12">
              <figure className="group">
                <LuxeImage
                  src={third.image.src}
                  alt={third.image.alt}
                  focalPoint={third.image.focalPoint}
                  aspect="cinema"
                  sizes="100vw"
                  hoverZoom
                />
                <figcaption className="mt-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <p className="text-display-3 font-medium text-ink">{third.title}</p>
                  <p className="max-w-md text-body-sm leading-7 text-mist">{third.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
