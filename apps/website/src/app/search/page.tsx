import { Suspense } from "react";
import { SearchClient } from "./SearchClient";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "جستجو",
  description: "جستجوی محصولات روشنایی رز لایتینگ.",
  path: "/search",
});

export default function SearchPage() {
  return (
    <div className="bg-canvas pb-24 pt-36 md:pt-44">
      <div className="shell">
        <p className="eyebrow font-display">SEARCH</p>
        <h1 className="mt-4 text-display-2 font-light text-ink">جستجو</h1>
        <p className="mt-4 max-w-xl text-body leading-8 text-mist">
          نام محصول، دسته یا کد کالا را جستجو کنید.
        </p>
        <Suspense fallback={<p className="mt-10 text-body-sm text-mist">در حال بارگذاری…</p>}>
          <SearchClient />
        </Suspense>
      </div>
    </div>
  );
}
