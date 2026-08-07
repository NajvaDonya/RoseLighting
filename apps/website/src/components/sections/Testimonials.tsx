import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "@/data/showroom";

export function Testimonials() {
  return (
    <section
      className="section-y text-canvas"
      style={{ background: "var(--color-brand-gradient)" }}
    >
      <div className="shell">
        <SectionHeading
          eyebrow="CLIENTS"
          title="اعتماد معماران و کارفرمایان"
          description="روایت کسانی که نور فضایشان را به ما سپرده‌اند."
          tone="light"
        />

        <RevealGroup className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <RevealItem key={testimonial.id}>
              <figure className="flex h-full flex-col justify-between rounded-panel border border-white/12 bg-white/[0.05] p-8 backdrop-blur-sm">
                <span aria-hidden className="font-display text-4xl leading-none text-gold/70">
                  ”
                </span>
                <blockquote className="mt-5 text-body leading-8 text-canvas/85">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-8">
                  <div className="h-px w-10 bg-gold/60" />
                  <p className="mt-4 text-body-sm font-medium text-canvas">{testimonial.author}</p>
                  <p className="mt-1 text-body-sm text-canvas/60">{testimonial.role}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
