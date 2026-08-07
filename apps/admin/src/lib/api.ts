const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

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
  price?: { amountMinor: number; currency: string };
  purchasePrice?: { amountMinor: number; currency: string };
  supplier?: { id: string; name: string } | null;
  attributes?: ProductAttributes;
};

export type Supplier = {
  id: string;
  nameFa: string;
  nameEn?: string | null;
  phone?: string | null;
  note?: string | null;
  productCount: number;
};

export type PriceAdjustTarget = "PURCHASE" | "SELL" | "BOTH";
export type PriceAdjustMode = "PERCENT" | "FIXED";

export type Order = {
  id: string;
  status: string;
  total?: { amountMinor: number; currency: string };
};

export type UserReportRow = {
  id: string;
  phone: string;
  displayName: string | null;
  isColleague: boolean;
  createdAt: string;
  lastLoginAt: string;
  orderCount: number;
  hasPurchased: boolean;
};

export type UserPurchaseFilter = "all" | "yes" | "no";
export type UserColleagueFilter = "all" | "yes" | "no";
export type AuthTokens = { accessToken: string; refreshToken?: string };

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string | null;
};

const ACCESS_TOKEN_KEY = "rcp_admin_token";
const REFRESH_TOKEN_KEY = "rcp_admin_refresh_token";

let refreshInFlight: Promise<string | null> | null = null;

function containsPersian(text: string) {
  return /[\u0600-\u06FF]/.test(text);
}

function formatApiError(text: string, status: number): string {
  try {
    const json = JSON.parse(text) as { detail?: string; code?: string };
    if (json.detail) {
      if (json.detail.includes("Unique constraint failed") && json.detail.includes("slug")) {
        return "این نامک (URL) قبلاً استفاده شده است.";
      }
      if (json.detail.includes("Unique constraint failed") && json.detail.includes("sku")) {
        return "این کد کالا قبلاً استفاده شده است.";
      }
      if (json.detail.includes("Unsupported MIME") || json.detail.includes("JPG")) {
        return "فقط تصاویر JPG، PNG یا WebP مجاز هستند.";
      }
      if (json.code === "UPSTREAM_ERROR" || json.detail.includes("Media upload failed")) {
        return "آپلود تصویر ناموفق بود.";
      }
      if (json.detail.includes("تأمین‌کننده یافت نشد")) {
        return "تأمین‌کننده یافت نشد یا حذف شده است.";
      }
      if (json.detail.includes("Media asset not found") || json.detail.includes("تصویر یافت نشد")) {
        return "تصویر انتخاب‌شده یافت نشد. دوباره تصویر را بارگذاری کنید.";
      }
      if (json.detail.includes("Product not found") || json.detail.includes("محصول یافت نشد")) {
        return "محصول یافت نشد.";
      }
      if (!containsPersian(json.detail)) {
        return `خطای API (${status})`;
      }
      return json.detail;
    }
  } catch {
    // ignore parse errors
  }
  return text && containsPersian(text) ? text : `خطای API (${status})`;
}

export function formatAdminError(err: unknown, fallback: string) {
  if (err instanceof Error) {
    const message = err.message.trim();
    if (!message) return fallback;
    if (containsPersian(message)) return message;
    if (message.includes("Cannot read properties") && message.includes("reset")) {
      return "عملیات انجام شد، اما بازنشانی فرم ناموفق بود.";
    }
    if (
      message.includes("Failed to fetch") ||
      message.includes("NetworkError") ||
      message.includes("Network request failed")
    ) {
      return "ارتباط با سرور برقرار نشد.";
    }
    return fallback;
  }
  if (typeof err === "string" && containsPersian(err)) return err;
  return fallback;
}

export function saveAdminTokens(tokens: AuthTokens) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  if (tokens.refreshToken) {
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  }
}

export function getAdminToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

function getAdminRefreshToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function clearAdminToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function refreshAdminToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const refreshToken = getAdminRefreshToken();
    if (!refreshToken) {
      clearAdminToken();
      return null;
    }

    const res = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Accept-Language": "fa",
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });

    if (!res.ok) {
      clearAdminToken();
      return null;
    }

    const tokens = (await res.json()) as AuthTokens;
    saveAdminTokens(tokens);
    return tokens.accessToken;
  })();

  try {
    return await refreshInFlight;
  } finally {
    refreshInFlight = null;
  }
}

async function authorizedFetch(
  path: string,
  init: RequestInit = {},
  retryOnUnauthorized = true,
): Promise<Response> {
  const token = getAdminToken();
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Accept-Language", "fa");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let res = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (res.status === 401 && retryOnUnauthorized && getAdminRefreshToken()) {
    const nextToken = await refreshAdminToken();
    if (nextToken) {
      headers.set("Authorization", `Bearer ${nextToken}`);
      res = await fetch(`${API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
        ...init,
        headers,
        cache: "no-store",
      });
    }
  }

  return res;
}

async function readApiError(res: Response): Promise<never> {
  const text = await res.text().catch(() => "");
  if (res.status === 401) {
    throw new Error("نشست شما منقضی شده است. لطفاً دوباره وارد شوید.");
  }
  if (res.status === 403) {
    throw new Error("دسترسی کافی ندارید.");
  }
  throw new Error(formatApiError(text, res.status));
}

async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: HeadersInit = {};
  if (options.body !== undefined) headers["Content-Type"] = "application/json";

  const res = await authorizedFetch(
    path,
    {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    },
    Boolean(options.token),
  );

  if (!res.ok) {
    await readApiError(res);
  }
  if (res.status === 204 || res.status === 202) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  requestOtp: (phone: string) =>
    apiFetch<void>("/auth/otp/request", { method: "POST", body: { phone } }),
  verifyOtp: (phone: string, code: string) =>
    apiFetch<AuthTokens>("/auth/otp/verify", { method: "POST", body: { phone, code } }),
  listProducts: () => apiFetch<{ data: ProductSummary[] }>("/products", { token: getAdminToken() }),
  createProduct: (payload: Record<string, unknown>) =>
    apiFetch<ProductSummary>("/admin/products", {
      method: "POST",
      token: getAdminToken(),
      body: payload,
    }),
  downloadProductImportTemplate: async () => {
    const res = await authorizedFetch("/admin/products/import/template");
    if (!res.ok) {
      await readApiError(res);
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products-template.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },
  importProductsCsv: async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const res = await authorizedFetch("/admin/products/import", {
      method: "POST",
      body: form,
    });
    if (!res.ok) {
      await readApiError(res);
    }
    return (await res.json()) as {
      total: number;
      created: number;
      failed: number;
      errors: Array<{ row: number; message: string }>;
    };
  },
  deleteProduct: (id: string) =>
    apiFetch<{ deleted: boolean; id: string }>(`/admin/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
      token: getAdminToken(),
    }),
  listCategories: () => apiFetch<{ data: Category[] }>("/categories", { token: getAdminToken() }),
  listOrders: () =>
    apiFetch<{ data: Order[]; meta?: { nextCursor?: string | null } }>("/admin/orders", {
      token: getAdminToken(),
    }),
  listUsers: (opts?: {
    purchase?: UserPurchaseFilter;
    colleague?: UserColleagueFilter;
    q?: string;
    cursor?: string;
  }) => {
    const params = new URLSearchParams();
    if (opts?.purchase && opts.purchase !== "all") params.set("purchase", opts.purchase);
    if (opts?.colleague && opts.colleague !== "all") params.set("colleague", opts.colleague);
    if (opts?.q?.trim()) params.set("q", opts.q.trim());
    if (opts?.cursor) params.set("cursor", opts.cursor);
    const qs = params.toString();
    return apiFetch<{
      data: UserReportRow[];
      meta: { nextCursor: string | null; hasMore: boolean };
    }>(`/admin/users${qs ? `?${qs}` : ""}`, { token: getAdminToken() });
  },
  updateUser: (id: string, payload: { isColleague: boolean }) =>
    apiFetch<{ id: string; phone: string; displayName: string | null; isColleague: boolean }>(
      `/admin/users/${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        token: getAdminToken(),
        body: payload,
      },
    ),
  getOrder: (id: string) =>
    apiFetch<Order>(`/admin/orders/${encodeURIComponent(id)}`, { token: getAdminToken() }),
  getInventory: () =>
    apiFetch<{
      data: Array<{
        sku: string;
        quantity?: number;
        onHand?: number;
        reserved?: number;
        available?: number;
        productName?: string;
      }>;
    }>("/admin/inventory", { token: getAdminToken() }),
  adjustInventory: (sku: string, delta: number, reason?: string) =>
    apiFetch<{ sku: string; onHand: number; available: number }>("/admin/inventory/adjust", {
      method: "POST",
      token: getAdminToken(),
      body: { sku, delta, reason },
    }),
  uploadMedia: async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const res = await authorizedFetch("/admin/media/upload", {
      method: "POST",
      body: form,
    });
    if (!res.ok) {
      await readApiError(res);
    }
    return (await res.json()) as { id: string; url: string };
  },
  listSuppliers: () =>
    apiFetch<{ data: Supplier[] }>("/admin/suppliers", { token: getAdminToken() }),
  createSupplier: (payload: {
    nameFa: string;
    nameEn?: string;
    phone?: string;
    note?: string;
  }) =>
    apiFetch<Supplier>("/admin/suppliers", {
      method: "POST",
      token: getAdminToken(),
      body: payload,
    }),
  updateSupplier: (
    id: string,
    payload: {
      nameFa?: string;
      nameEn?: string | null;
      phone?: string | null;
      note?: string | null;
    },
  ) =>
    apiFetch<Supplier>(`/admin/suppliers/${encodeURIComponent(id)}`, {
      method: "PATCH",
      token: getAdminToken(),
      body: payload,
    }),
  deleteSupplier: (id: string) =>
    apiFetch<{ deleted: boolean; id: string }>(`/admin/suppliers/${encodeURIComponent(id)}`, {
      method: "DELETE",
      token: getAdminToken(),
    }),
  previewSupplierAdjust: (id: string) =>
    apiFetch<{ supplierId: string; updatedProducts: number; updatedVariants: number }>(
      `/admin/suppliers/${encodeURIComponent(id)}/adjust-preview`,
      { token: getAdminToken() },
    ),
  adjustSupplierPrices: (
    id: string,
    payload: { target: PriceAdjustTarget; mode: PriceAdjustMode; value: number },
  ) =>
    apiFetch<{ updatedProducts: number; updatedVariants: number }>(
      `/admin/suppliers/${encodeURIComponent(id)}/adjust-prices`,
      {
        method: "POST",
        token: getAdminToken(),
        body: payload,
      },
    ),
  getSettings: () =>
    apiFetch<{ installmentFeePercent: number }>("/admin/settings", {
      token: getAdminToken(),
    }),
  updateSettings: (payload: { installmentFeePercent: number }) =>
    apiFetch<{ installmentFeePercent: number }>("/admin/settings", {
      method: "PATCH",
      token: getAdminToken(),
      body: payload,
    }),
};

export function getApiBaseUrl() {
  return API_URL;
}

export function formatMoney(amountMinor?: number) {
  if (amountMinor == null) return "—";
  return new Intl.NumberFormat("fa-IR").format(amountMinor) + " ریال";
}

const ORDER_STATUS_FA: Record<string, string> = {
  PLACED: "ثبت‌شده",
  PAID: "پرداخت‌شده",
  PREPARING: "در حال آماده‌سازی",
  SHIPPED: "ارسال‌شده",
  COMPLETED: "تکمیل‌شده",
  CANCELLED: "لغوشده",
  PENDING: "در انتظار",
  SUCCEEDED: "موفق",
  FAILED: "ناموفق",
};

export function formatOrderStatus(status: string) {
  return ORDER_STATUS_FA[status] ?? status;
}
