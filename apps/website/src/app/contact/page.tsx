import { ContactForm } from "./ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "تماس و مشاوره",
  description: "درخواست مشاوره طراحی نور و تماس با گالری Rose Lighting.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="eyebrow font-display">CONTACT</p>
          <h1 className="mt-4 text-display-2 font-light text-ink">تماس و مشاوره</h1>
          <p className="mt-5 max-w-md text-body leading-8 text-mist">
            برای انتخاب نور مناسب فضا، مشخصات فنی یا بازدید از گالری پیام بگذارید؛ تیم رز لایتینگ با
            شما هماهنگ می‌شود.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
