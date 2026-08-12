const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export type Money = { amountMinor: number; currency: string };

export type Category = {
  id: string;
  slug: string;
  name: string;
  children?: Category[];
};

export type ProductAttributes = {
  family: string;
  style: string;
  origin: string;
};

export type ProductSummary = {
  id: string;
  slug: string;
  name: string;
  price: Money;
  imageUrl?: string | null;
  attributes?: ProductAttributes;
};

export type ProductDetail = ProductSummary & {
  description: string;
  category?: { slug: string; name: string };
  variants: Array<{
    id: string;
    sku: string;
    price: Money;
    available?: number;
    inStock?: boolean;
  }>;
};

export type CartItem = {
  id?: string;
  variantId: string;
  sku?: string;
  productName?: string;
  name?: string;
  quantity: number;
  unitPrice: Money;
  lineTotal: Money;
};

export type Cart = {
  id: string;
  guestKey?: string | null;
  items: CartItem[];
  subtotal: Money;
};

export type Order = {
  id: string;
  number?: string;
  status: string;
  total?: Money;
  items?: CartItem[];
};

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
  user?: { id: string; phone: string; roles: string[] };
};

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
  guestKey?: string | null;
  idempotencyKey?: string;
  searchParams?: Record<string, string | undefined>;
};

async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = new URL(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`);
  if (options.searchParams) {
    for (const [key, value] of Object.entries(options.searchParams)) {
      if (value) url.searchParams.set(key, value);
    }
  }

  const headers: HeadersInit = {
    Accept: "application/json",
    "Accept-Language": "fa",
  };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  if (options.guestKey) headers["X-Guest-Key"] = options.guestKey;
  if (options.idempotencyKey) headers["Idempotency-Key"] = options.idempotencyKey;

  const res = await fetch(url, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text || res.statusText}`);
  }
  if (res.status === 204 || res.status === 202) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  health: () => apiFetch<{ status: string }>("/health"),
  listCategories: () => apiFetch<{ data: Category[] }>("/categories"),
  listProducts: (categorySlug?: string, cursor?: string, q?: string) =>
    apiFetch<{ data: ProductSummary[]; meta?: { nextCursor?: string | null } }>("/products", {
      searchParams: { categorySlug, cursor, q },
    }),
  searchProducts: (q: string, categorySlug?: string, cursor?: string) =>
    apiFetch<{ data: ProductSummary[]; meta?: { nextCursor?: string | null } }>("/search", {
      searchParams: { q, categorySlug, cursor },
    }),
  getProduct: (slug: string) => apiFetch<ProductDetail>(`/products/${encodeURIComponent(slug)}`),
  getWishlist: (opts: { token?: string | null; guestKey?: string | null }) =>
    apiFetch<{
      id: string;
      items: Array<{
        id: string;
        productId: string;
        slug: string;
        name: string;
        imageUrl?: string | null;
        price: Money;
        variantId?: string | null;
      }>;
    }>("/wishlist", opts),
  addWishlistItem: (
    opts: { token?: string | null; guestKey?: string | null },
    productId: string,
  ) =>
    apiFetch<{ id: string; items: unknown[] }>("/wishlist/items", {
      method: "POST",
      ...opts,
      body: { productId },
    }),
  removeWishlistItem: (
    opts: { token?: string | null; guestKey?: string | null },
    productId: string,
  ) =>
    apiFetch<{ id: string; items: unknown[] }>(
      `/wishlist/items/${encodeURIComponent(productId)}`,
      { method: "DELETE", ...opts },
    ),
  createLead: (payload: {
    type?: "CONTACT" | "CONSULTATION";
    name: string;
    phone: string;
    email?: string;
    message: string;
    source?: string;
    productId?: string;
  }) => apiFetch<{ id: string }>("/leads", { method: "POST", body: payload }),
  getHomeCms: () =>
    apiFetch<{ data: Record<string, Record<string, unknown>> }>("/cms/pages/home"),
  getCart: (opts: { token?: string | null; guestKey?: string | null }) =>
    apiFetch<Cart>("/cart", opts),
  addCartItem: (
    opts: { token?: string | null; guestKey?: string | null },
    variantId: string,
    quantity: number,
  ) =>
    apiFetch<Cart>("/cart", {
      method: "POST",
      ...opts,
      idempotencyKey: crypto.randomUUID(),
      body: { variantId, quantity },
    }),
  checkout: (
    token: string,
    shippingAddress: {
      fullName: string;
      line1: string;
      city: string;
      postalCode: string;
      phone: string;
    },
  ) =>
    apiFetch<Order>("/checkout", {
      method: "POST",
      token,
      idempotencyKey: crypto.randomUUID(),
      body: { shippingAddress },
    }),
  getOrder: (token: string, id: string) =>
    apiFetch<Order>(`/orders/${encodeURIComponent(id)}`, { token }),
  completeSandboxPayment: (token: string, orderId: string) =>
    apiFetch<Order>("/payments/sandbox/complete", {
      method: "POST",
      token,
      idempotencyKey: crypto.randomUUID(),
      body: { orderId },
    }),
  requestOtp: (phone: string) =>
    apiFetch<void>("/auth/otp/request", { method: "POST", body: { phone } }),
  verifyOtp: (phone: string, code: string, guestKey?: string | null) =>
    apiFetch<AuthTokens>("/auth/otp/verify", {
      method: "POST",
      body: { phone, code },
      guestKey,
    }),
};

export function formatMoney(money?: Money | null): string {
  if (!money) return "—";
  try {
    return new Intl.NumberFormat("fa-IR").format(money.amountMinor) + " ریال";
  } catch {
    return `${money.amountMinor} ${money.currency}`;
  }
}

export function getApiBaseUrl(): string {
  return API_URL;
}

export function findCategoryName(categories: Category[], slug: string): string | undefined {
  for (const category of categories) {
    if (category.slug === slug) return category.name;
    if (category.children?.length) {
      const nested = findCategoryName(category.children, slug);
      if (nested) return nested;
    }
  }
  return undefined;
}
