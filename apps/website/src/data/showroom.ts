import type {
  FilterOption,
  InspirationEntry,
  ShowroomCollection,
  ShowroomProduct,
  SocialPost,
  Testimonial,
} from "./types";

const IRR = (amount: number) => ({ amountMinor: amount, currency: "IRR" });

export const collections: ShowroomCollection[] = [
  {
    slug: "chandelier",
    title: "لوستر",
    latin: "Chandeliers",
    description: "نقطه کانونی سالن‌ها، لابی‌ها و فضاهای پذیرایی؛ جایی که نور نقش معماری پیدا می‌کند.",
    image: {
      src: "/placeholders/collection-chandelier.webp",
      alt: "لوستر برنجی مجسمه‌وار بالای میز ناهارخوری سنگی در اتاقی روشن",
      focalPoint: { x: 50, y: 38 },
    },
  },
  {
    slug: "wall-light",
    title: "دیوارکوب",
    latin: "Wall Lights",
    description: "نور مکمل برای راهرو، اتاق خواب و دیوارهای شاخص، با هاله‌ای آرام روی سطح.",
    image: {
      src: "/placeholders/collection-wall.webp",
      alt: "دو دیوارکوب برنجی مینیمال با نور گرم روی دیوار گچی روشن",
      focalPoint: { x: 45, y: 42 },
    },
  },
  {
    slug: "linear-light",
    title: "لاینر",
    latin: "Linear",
    description: "نور خطی مینیمال برای آشپزخانه‌های مدرن، میز کار و فضاهای پروژه‌ای.",
    image: {
      src: "/placeholders/collection-linear.webp",
      alt: "چراغ خطی برنجی بلند بالای جزیره آشپزخانه سنگی",
      focalPoint: { x: 50, y: 35 },
    },
  },
  {
    slug: "floor-lamp",
    title: "آباژور",
    latin: "Floor Lamps",
    description: "نور گرم و دکوراتیو برای گوشه‌های آرام خانه و فضاهای مطالعه.",
    image: {
      src: "/placeholders/collection-floor.webp",
      alt: "آباژور برنجی منحنی کنار مبل کتان در گوشه‌ای دنج",
      focalPoint: { x: 55, y: 45 },
    },
  },
];

export const products: ShowroomProduct[] = [
  {
    id: "p-centi-120",
    slug: "chandelier-centi-modern-brass-120",
    name: "لوستر حلقه‌ای سنتی برنجی ۱۲۰",
    price: IRR(184_000_000),
    collectionSlug: "chandelier",
    style: "مدرن",
    origin: "وارداتی",
    material: "برنج مات",
    badge: "منتخب",
    description:
      "سه حلقه هم‌مرکز از برنج مات با شیشه اپال، طراحی‌شده برای سالن‌های بلند و فضاهای پذیرایی.",
    attributes: { family: "لوستر", style: "مدرن", origin: "وارداتی" },
    image: {
      src: "/placeholders/product-chandelier-01.webp",
      alt: "لوستر با حلقه‌های هم‌مرکز برنجی و لامپ‌های شیشه‌ای مات",
      focalPoint: { x: 50, y: 45 },
    },
  },
  {
    id: "p-linea-180",
    slug: "linear-linea-brass-180",
    name: "چراغ خطی لینه‌آ ۱۸۰",
    price: IRR(96_500_000),
    collectionSlug: "linear-light",
    style: "مینیمال",
    origin: "داخلی",
    material: "برنج مات",
    description: "یک خط پیوسته نور با دیفیوزر مات، مناسب جزیره آشپزخانه و میزهای بلند.",
    attributes: { family: "لاینر", style: "مینیمال", origin: "داخلی" },
    image: {
      src: "/placeholders/product-linear-02.webp",
      alt: "چراغ آویز خطی برنجی با دیفیوزر مات",
      focalPoint: { x: 50, y: 45 },
    },
  },
  {
    id: "p-arco-sconce",
    slug: "wall-arco-alabaster",
    name: "دیوارکوب آرکو آلاباستر",
    price: IRR(38_400_000),
    collectionSlug: "wall-light",
    style: "کلاسیک مدرن",
    origin: "وارداتی",
    material: "آلاباستر و برنج",
    description: "بازوی منحنی برنجی با حباب آلاباستر که نوری گرم و پخش‌شده روی دیوار می‌نشاند.",
    attributes: { family: "دیوارکوب", style: "کلاسیک مدرن", origin: "وارداتی" },
    image: {
      src: "/placeholders/product-sconce-03.webp",
      alt: "دیوارکوب با بازوی برنجی منحنی و حباب آلاباستر",
      focalPoint: { x: 45, y: 40 },
    },
  },
  {
    id: "p-dome-floor",
    slug: "floor-dome-marble",
    name: "آباژور دام مرمر",
    price: IRR(52_900_000),
    collectionSlug: "floor-lamp",
    style: "مینیمال",
    origin: "داخلی",
    material: "مرمر و برنج",
    description: "پایه مرمر سفید، بدنه برنجی باریک و کلاهک گنبدی که نور را به پایین هدایت می‌کند.",
    attributes: { family: "آباژور", style: "مینیمال", origin: "داخلی" },
    image: {
      src: "/placeholders/product-floor-04.webp",
      alt: "آباژور ایستاده با پایه مرمر سفید و کلاهک گنبدی",
      focalPoint: { x: 50, y: 42 },
    },
  },
  {
    id: "p-cascata-crystal",
    slug: "chandelier-cascata-crystal",
    name: "لوستر آبشاری کاسکاتا",
    price: IRR(268_000_000),
    collectionSlug: "chandelier",
    style: "لوکس کلاسیک",
    origin: "وارداتی",
    material: "کریستال و برنج",
    badge: "جدید",
    description: "آبشاری از میله‌های کریستال شفاف روی اسکلت برنجی باریک، برای فضاهای دوبلکس.",
    attributes: { family: "لوستر", style: "لوکس کلاسیک", origin: "وارداتی" },
    image: {
      src: "/placeholders/product-crystal-05.webp",
      alt: "لوستر آبشاری با میله‌های کریستال شفاف و قاب برنجی",
      focalPoint: { x: 50, y: 45 },
    },
  },
  {
    id: "p-sfera-cluster",
    slug: "pendant-sfera-cluster",
    name: "آویز خوشه‌ای سفرا",
    price: IRR(74_200_000),
    collectionSlug: "chandelier",
    style: "مدرن",
    origin: "داخلی",
    material: "شیشه اپال و برنج",
    description: "شش گوی شیشه‌ای اپال در ارتفاع‌های متفاوت، ترکیبی سبک و شاعرانه از نور.",
    attributes: { family: "لوستر", style: "مدرن", origin: "داخلی" },
    image: {
      src: "/placeholders/product-globe-06.webp",
      alt: "آویز خوشه‌ای با گوی‌های شیشه‌ای اپال روی میله‌های برنجی",
      focalPoint: { x: 50, y: 45 },
    },
  },
];

export const featuredProducts = products.filter((product) =>
  ["p-centi-120", "p-cascata-crystal", "p-linea-180"].includes(product.id),
);

export const heroImage = {
  src: "/placeholders/hero-showroom.webp",
  alt: "سالن نمایش بلند با لوسترهای برنجی و نور طبیعی ملایم",
  focalPoint: { x: 62, y: 45 },
};

/** Used when an API product has no photograph yet, so layouts never collapse. */
export const fallbackProductImage = {
  src: "/placeholders/product-globe-06.webp",
  alt: "تصویر محصول رز لایتینگ",
  focalPoint: { x: 50, y: 45 },
};

export const storyImage = {
  src: "/placeholders/story-atelier.webp",
  alt: "میز کار آتلیه با قطعات برنجی، حباب آلاباستر و طرح دستی چراغ",
  focalPoint: { x: 50, y: 50 },
};

export const inspiration: InspirationEntry[] = [
  {
    id: "insp-1",
    title: "نشیمن دوبلکس",
    caption: "لوستر آبشاری در فضای دو ارتفاعی با مبلمان مخملی سبز عمیق",
    image: {
      src: "/placeholders/inspiration-01.webp",
      alt: "نشیمن دوبلکس لوکس با لوستر آبشاری و مبل مخمل سبز",
      focalPoint: { x: 50, y: 40 },
    },
  },
  {
    id: "insp-2",
    title: "جزئیات آلاباستر",
    caption: "نمای نزدیک از آویز آلاباستر در کنار کابینت سبز-آبی تیره",
    image: {
      src: "/placeholders/inspiration-02.webp",
      alt: "نمای نزدیک آویز آلاباستر روشن کنار کابینت تیره و دستگیره برنجی",
      focalPoint: { x: 40, y: 50 },
    },
  },
  {
    id: "insp-3",
    title: "راه‌پله مرکزی",
    caption: "آویز عمودی بلند که فضای راه‌پله را به یک اثر نوری تبدیل می‌کند",
    image: {
      src: "/placeholders/inspiration-03.webp",
      alt: "راه‌پله سنگی با آویز عمودی بلند و سایه‌های نرم",
      focalPoint: { x: 55, y: 45 },
    },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "انتخاب نور برای پروژه‌ای که سه سال رویش کار کرده بودیم، سخت‌ترین تصمیم بود. تیم رز لایتینگ دقیقاً همان چیزی را پیشنهاد داد که معماری فضا می‌طلبید.",
    author: "مهندس نگار رستمی",
    role: "معمار داخلی، تهران",
  },
  {
    id: "t-2",
    quote:
      "کیفیت متریال و رنگ نور دقیقاً همانی بود که در نمونه دیده بودیم. نصب هم بدون کوچک‌ترین مشکل انجام شد.",
    author: "سامان کاشانی",
    role: "کارفرمای پروژه مسکونی، اصفهان",
  },
  {
    id: "t-3",
    quote:
      "برای لابی هتل به چیزی نیاز داشتیم که هم شاخص باشد و هم آرام. نتیجه از تصور ما فراتر بود.",
    author: "لیلا موحد",
    role: "مدیر پروژه، شیراز",
  },
];

export const socialPosts: SocialPost[] = [
  {
    id: "s-1",
    handle: "@roselighting",
    image: {
      src: "/placeholders/inspiration-02.webp",
      alt: "جزئیات آویز آلاباستر در قاب مربع",
      focalPoint: { x: 40, y: 45 },
    },
  },
  {
    id: "s-2",
    handle: "@roselighting",
    image: {
      src: "/placeholders/collection-wall.webp",
      alt: "دیوارکوب‌های برنجی در راهرو",
      focalPoint: { x: 40, y: 40 },
    },
  },
  {
    id: "s-3",
    handle: "@roselighting",
    image: {
      src: "/placeholders/collection-linear.webp",
      alt: "چراغ خطی بالای جزیره آشپزخانه",
      focalPoint: { x: 50, y: 30 },
    },
  },
  {
    id: "s-4",
    handle: "@roselighting",
    image: {
      src: "/placeholders/inspiration-03.webp",
      alt: "آویز عمودی در راه‌پله",
      focalPoint: { x: 52, y: 35 },
    },
  },
  {
    id: "s-5",
    handle: "@roselighting",
    image: {
      src: "/placeholders/collection-floor.webp",
      alt: "آباژور برنجی در گوشه نشیمن",
      focalPoint: { x: 50, y: 40 },
    },
  },
  {
    id: "s-6",
    handle: "@roselighting",
    image: {
      src: "/placeholders/product-globe-06.webp",
      alt: "آویز خوشه‌ای شیشه‌ای",
      focalPoint: { x: 50, y: 45 },
    },
  },
];

export const styleFilters: FilterOption[] = [
  { value: "all", label: "همه" },
  ...Array.from(new Set(products.map((product) => product.style))).map((style) => ({
    value: style,
    label: style,
  })),
];

export const originFilters: FilterOption[] = [
  { value: "all", label: "همه" },
  ...Array.from(new Set(products.map((product) => product.origin))).map((origin) => ({
    value: origin,
    label: origin,
  })),
];

export const collectionFilters: FilterOption[] = [
  { value: "all", label: "همه مجموعه‌ها" },
  ...collections.map((collection) => ({ value: collection.slug, label: collection.title })),
];

export const priceFilters: FilterOption[] = [
  { value: "all", label: "همه" },
  { value: "under-50", label: "تا ۵۰ میلیون" },
  { value: "50-150", label: "۵۰ تا ۱۵۰ میلیون" },
  { value: "over-150", label: "بیش از ۱۵۰ میلیون" },
];

export function matchesPriceBand(amountMinor: number, band: string): boolean {
  const millions = amountMinor / 1_000_000;
  if (band === "under-50") return millions < 50;
  if (band === "50-150") return millions >= 50 && millions <= 150;
  if (band === "over-150") return millions > 150;
  return true;
}
