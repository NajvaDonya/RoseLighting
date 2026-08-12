import { WishlistClient } from "./WishlistClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "علاقه‌مندی‌ها",
  description: "فهرست محصولات ذخیره‌شده در Rose Lighting.",
  path: "/wishlist",
});

export default function WishlistPage() {
  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell">
        <p className="eyebrow font-display">WISHLIST</p>
        <h1 className="mt-4 text-display-2 font-light text-ink">علاقه‌مندی‌ها</h1>
        <p className="mt-4 max-w-xl text-body leading-8 text-mist">
          قطعاتی که برای انتخاب نهایی کنار گذاشته‌اید.
        </p>
        <WishlistClient />
      </div>
    </div>
  );
}
