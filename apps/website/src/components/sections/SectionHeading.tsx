import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  align?: "start" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "start",
  tone = "dark",
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <Reveal>
      <div
        className={[
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          align === "center" ? "text-center md:flex-col md:items-center" : "",
        ].join(" ")}
      >
        <div className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
          <p className={`eyebrow font-display ${isLight ? "text-canvas/60" : ""}`}>{eyebrow}</p>
          <h2
            className={`mt-4 text-display-2 font-medium ${isLight ? "text-canvas" : "text-ink"}`}
          >
            {title}
          </h2>
          {description ? (
            <p
              className={`mt-5 text-body leading-8 ${isLight ? "text-canvas/70" : "text-mist"}`}
            >
              {description}
            </p>
          ) : null}
        </div>

        {action ? (
          <Link
            href={action.href}
            className={[
              "group inline-flex shrink-0 items-center gap-3 text-body-sm transition-colors duration-500",
              isLight ? "text-canvas hover:text-gold" : "text-ink hover:text-gold-deep",
            ].join(" ")}
          >
            {action.label}
            <span className="h-px w-8 bg-gold transition-all duration-700 ease-luxe group-hover:w-14" />
          </Link>
        ) : null}
      </div>
    </Reveal>
  );
}
