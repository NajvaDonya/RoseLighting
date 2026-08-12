/** Shared CMS section metadata — keys preserved for website adapters. */

export const CMS_SECTION_META: Record<
  string,
  { label: string; description: string; order: number }
> = {
  hero: {
    label: "هیرو",
    description: "بخش اصلی بالای صفحه خانه",
    order: 10,
  },
  featured: {
    label: "محصولات ویژه",
    description: "نمایش محصولات منتخب",
    order: 20,
  },
  collections_rail: {
    label: "مجموعه‌ها",
    description: "ریل افقی مجموعه‌ها",
    order: 30,
  },
  inspiration: {
    label: "الهام",
    description: "گالری الهام‌بخش",
    order: 40,
  },
  story: {
    label: "داستان برند",
    description: "روایت و هویت رز لایتینگ",
    order: 50,
  },
  testimonials: {
    label: "نظرات مشتریان",
    description: "توصیه‌ها و نقل‌قول‌ها",
    order: 60,
  },
  social: {
    label: "شبکه‌های اجتماعی",
    description: "نمایش اینستاگرام و شبکه‌ها",
    order: 70,
  },
  closing_cta: {
    label: "فراخوان پایانی",
    description: "دکمه و پیام پایانی صفحه",
    order: 80,
  },
};

export const CMS_HOME_KEYS = Object.keys(CMS_SECTION_META);

export type HeroPayload = {
  eyebrow?: string;
  headline?: string;
  headlineLines?: string[];
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl?: string;
  imageMediaId?: string;
  mobileImageUrl?: string;
  mobileImageMediaId?: string;
  overlay?: boolean;
  textAlign?: "right" | "center" | "left";
};

export type GenericSectionPayload = Record<string, unknown>;

export function defaultHeroPayload(): HeroPayload {
  return {
    eyebrow: "ROSE LIGHTING — MILANO EDIT",
    headline: "نور، به‌مثابه\nجواهرِ فضا",
    headlineLines: ["نور، به‌مثابه", "جواهرِ فضا"],
    subcopy:
      "گالری روشنایی رز؛ جایی برای انتخاب لوستر و چراغ‌هایی که فضا را نه فقط روشن، بلکه تعریف می‌کنند.",
    ctaLabel: "ورود به گالری",
    ctaHref: "/collections",
    secondaryCtaLabel: "مشاهده مجموعه‌ها",
    secondaryCtaHref: "#collections",
    overlay: true,
    textAlign: "right",
  };
}

export function normalizeHeroPayload(raw: Record<string, unknown> | null | undefined): HeroPayload {
  const base = defaultHeroPayload();
  if (!raw || !Object.keys(raw).length) return base;
  const headline =
    typeof raw.headline === "string"
      ? raw.headline
      : Array.isArray(raw.headlineLines)
        ? (raw.headlineLines as string[]).join("\n")
        : base.headline;
  const lines = headline?.split("\n").filter(Boolean) ?? base.headlineLines;
  return {
    ...base,
    ...raw,
    headline,
    headlineLines: lines,
    eyebrow: typeof raw.eyebrow === "string" ? raw.eyebrow : base.eyebrow,
    subcopy: typeof raw.subcopy === "string" ? raw.subcopy : base.subcopy,
    ctaLabel: typeof raw.ctaLabel === "string" ? raw.ctaLabel : base.ctaLabel,
    ctaHref: typeof raw.ctaHref === "string" ? raw.ctaHref : base.ctaHref,
    secondaryCtaLabel:
      typeof raw.secondaryCtaLabel === "string" ? raw.secondaryCtaLabel : base.secondaryCtaLabel,
    secondaryCtaHref:
      typeof raw.secondaryCtaHref === "string" ? raw.secondaryCtaHref : base.secondaryCtaHref,
    imageUrl: typeof raw.imageUrl === "string" ? raw.imageUrl : undefined,
    imageMediaId: typeof raw.imageMediaId === "string" ? raw.imageMediaId : undefined,
    mobileImageUrl: typeof raw.mobileImageUrl === "string" ? raw.mobileImageUrl : undefined,
    mobileImageMediaId:
      typeof raw.mobileImageMediaId === "string" ? raw.mobileImageMediaId : undefined,
    overlay: raw.overlay !== false,
    textAlign:
      raw.textAlign === "left" || raw.textAlign === "center" || raw.textAlign === "right"
        ? raw.textAlign
        : "right",
  };
}

export type GenericBlockPayload = {
  eyebrow?: string;
  headline?: string;
  subcopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  imageMediaId?: string;
  items?: Array<{ quote?: string; name?: string; role?: string }>;
};

export function defaultGenericPayload(key: string): GenericBlockPayload {
  switch (key) {
    case "featured":
      return {
        eyebrow: "منتخب گالری",
        headline: "محصولات ویژه",
        subcopy: "چند قطعه منتخب از مجموعه فعلی رز لایتینگ.",
      };
    case "collections_rail":
      return {
        eyebrow: "مجموعه‌ها",
        headline: "کاوش در مجموعه‌ها",
        subcopy: "مجموعه‌هایی برای فضاهای مختلف خانه و پروژه.",
      };
    case "inspiration":
      return {
        eyebrow: "الهام",
        headline: "فضاهایی که با نور تعریف می‌شوند",
        subcopy: "نمونه‌هایی از چیدمان و ترکیب نور در فضاهای واقعی.",
      };
    case "story":
      return {
        eyebrow: "داستان",
        headline: "رز لایتینگ",
        subcopy: "روایت برند، کیفیت ساخت و نگاه ما به نور.",
        imageUrl: undefined,
      };
    case "testimonials":
      return {
        eyebrow: "نظرات",
        headline: "از زبان مشتریان",
        items: [{ quote: "انتخابی دقیق و باکیفیت برای پروژه ما.", name: "مشتری", role: "معمار" }],
      };
    case "social":
      return {
        eyebrow: "شبکه‌ها",
        headline: "رز را دنبال کنید",
        subcopy: "آخرین پروژه‌ها و محصولات در اینستاگرام.",
        ctaHref: "https://instagram.com",
        ctaLabel: "اینستاگرام",
      };
    case "closing_cta":
      return {
        headline: "آماده انتخاب نور فضای خود هستید؟",
        subcopy: "از گالری دیدن کنید یا برای مشاوره با ما در تماس باشید.",
        ctaLabel: "ورود به گالری",
        ctaHref: "/collections",
      };
    default:
      return { headline: CMS_SECTION_META[key]?.label ?? key };
  }
}

export function normalizeGenericPayload(
  key: string,
  raw: Record<string, unknown> | null | undefined,
): GenericBlockPayload {
  const base = defaultGenericPayload(key);
  if (!raw || !Object.keys(raw).length) return base;
  return { ...base, ...raw };
}

export function validateHero(payload: HeroPayload): string[] {
  const errors: string[] = [];
  if (!(payload.eyebrow ?? "").trim()) errors.push("ابرو الزامی است.");
  if (!(payload.headline ?? "").trim()) errors.push("عنوان اصلی الزامی است.");
  if ((payload.eyebrow ?? "").length > 80) errors.push("ابرو حداکثر ۸۰ کاراکتر.");
  if ((payload.headline ?? "").length > 160) errors.push("عنوان حداکثر ۱۶۰ کاراکتر.");
  if ((payload.subcopy ?? "").length > 400) errors.push("زیرعنوان حداکثر ۴۰۰ کاراکتر.");
  if (!(payload.ctaLabel ?? "").trim()) errors.push("متن دکمه الزامی است.");
  if (!(payload.ctaHref ?? "").trim()) errors.push("لینک دکمه الزامی است.");
  return errors;
}
