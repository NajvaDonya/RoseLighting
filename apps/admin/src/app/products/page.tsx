"use client";

import { type FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  generateProductDescriptionFa,
  generateProductSlug,
  type ProductSeoOrigin,
} from "@rose-lighting/utils";
import {
  api,
  formatAdminError,
  formatMoney,
  getAdminToken,
  type Category,
  type ProductSummary,
  type Supplier,
} from "@/lib/api";

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductSummary[]>([]);
  const [categories, setCategories] = useState<Array<Category & { label: string }>>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [listMessage, setListMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [imageMediaId, setImageMediaId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importing, setImporting] = useState(false);
  const [importMessage, setImportMessage] = useState("");
  const [importErrors, setImportErrors] = useState<Array<{ row: number; message: string }>>([]);
  const [nameFa, setNameFa] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [origin, setOrigin] = useState<ProductSeoOrigin>("IMPORTED");
  const [sku, setSku] = useState("");
  const [urlKeywords, setUrlKeywords] = useState("");
  const [slug, setSlug] = useState("");
  const [descriptionFa, setDescriptionFa] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [descriptionTouched, setDescriptionTouched] = useState(false);
  const [editing, setEditing] = useState<ProductSummary | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editSaving, setEditSaving] = useState(false);
  const [editTab, setEditTab] = useState<"general" | "pricing" | "specs" | "media" | "seo">("general");
  const [editSkuNote, setEditSkuNote] = useState("");
  const [editSeoKeywords, setEditSeoKeywords] = useState("");
  const [editMediaUrl, setEditMediaUrl] = useState("");
  const [editMediaId, setEditMediaId] = useState("");

  async function refresh() {
    setLoading(true);
    setError("");
    try {
      const [productRes, categoryRes, supplierRes] = await Promise.all([
        api.listProducts(),
        api.listCategories(),
        api.listSuppliers(),
      ]);
      setProducts(productRes.data ?? []);
      setCategories(flattenLeafCategories(categoryRes.data ?? []));
      setSuppliers(supplierRes.data ?? []);
    } catch {
      setError("بارگذاری ناموفق بود. وارد شوید یا اتصال سرور را بررسی کنید.");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    const category = categories.find((c) => c.id === categoryId);
    if (!category) return;
    const input = {
      nameFa,
      categorySlug: category.slug,
      categoryLabel: category.label,
      origin,
      urlKeywords,
      sku,
    };

    if (!slugTouched) {
      try {
        setSlug(generateProductSlug(input));
      } catch {
        setSlug("");
      }
    }

    if (nameFa.trim() && !descriptionTouched) {
      setDescriptionFa(generateProductDescriptionFa(input));
    }
  }, [categories, categoryId, descriptionTouched, nameFa, origin, sku, slugTouched, urlKeywords]);

  async function onUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!getAdminToken()) {
      setMessage("لطفاً وارد شوید.");
      router.push("/login");
      return;
    }
    setUploading(true);
    setMessage("");
    try {
      const asset = await api.uploadMedia(file);
      setImageUrl(asset.url);
      setImageMediaId(asset.id);
      setMessage("تصویر آپلود شد.");
    } catch (err) {
      const msg = formatAdminError(err, "آپلود ناموفق بود.");
      setMessage(msg);
      if (msg.includes("وارد")) router.push("/login");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const supplierId = String(form.get("supplierId") ?? "");
    if (!categoryId) {
      setMessage("دسته را انتخاب کنید.");
      return;
    }
    if (!supplierId) {
      setMessage("تأمین‌کننده را انتخاب کنید.");
      return;
    }
    const onHandRaw = String(form.get("onHand") ?? "").trim();
    const onHand = onHandRaw ? Number(onHandRaw) : 0;
    try {
      await api.createProduct({
        slug,
        nameFa,
        descriptionFa,
        categoryId,
        supplierId,
        origin,
        ...(imageMediaId ? { imageMediaId } : imageUrl ? { imageUrl } : {}),
        variants: [
          {
            sku,
            priceMinor: Number(form.get("priceMinor") ?? 0),
            purchasePriceMinor: Number(form.get("purchasePriceMinor") ?? 0),
            currency: "IRR",
            onHand,
          },
        ],
      });
      setMessage("محصول ایجاد شد.");
      formEl.reset();
      resetSeoFormState();
      setImageUrl("");
      setImageMediaId("");
      await refresh();
    } catch (err) {
      setMessage(formatAdminError(err, "ایجاد محصول ناموفق بود."));
    }
  }

  async function onDelete(product: ProductSummary) {
    if (!getAdminToken()) {
      setListMessage("لطفاً وارد شوید.");
      router.push("/login");
      return;
    }
    setListMessage("");
    setDeletingId(product.id);
    try {
      await api.deleteProduct(product.id);
      setConfirmDeleteId(null);
      setListMessage("محصول حذف شد.");
      await refresh();
    } catch (err) {
      const msg = formatAdminError(err, "حذف محصول ناموفق بود.");
      setListMessage(msg);
      if (msg.includes("وارد")) router.push("/login");
    } finally {
      setDeletingId(null);
    }
  }

  async function onDownloadTemplate() {
    setImportMessage("");
    try {
      await api.downloadProductImportTemplate();
      setImportMessage("قالب CSV دانلود شد.");
    } catch (err) {
      setImportMessage(formatAdminError(err, "دانلود قالب ناموفق بود."));
    }
  }

  async function onImportCsv(e: FormEvent) {
    e.preventDefault();
    setImportMessage("");
    setImportErrors([]);
    if (!importFile) {
      setImportMessage("یک فایل CSV انتخاب کنید.");
      return;
    }
    if (!getAdminToken()) {
      setImportMessage("لطفاً وارد شوید.");
      router.push("/login");
      return;
    }
    setImporting(true);
    try {
      const result = await api.importProductsCsv(importFile);
      setImportMessage(`${result.created} از ${result.total} محصول ایجاد شد.`);
      setImportErrors(result.errors ?? []);
      setImportFile(null);
      if (result.created > 0) await refresh();
    } catch (err) {
      setImportMessage(formatAdminError(err, "ورود گروهی ناموفق بود."));
    } finally {
      setImporting(false);
    }
  }

  function resetSeoFormState() {
    setNameFa("");
    setCategoryId("");
    setOrigin("IMPORTED");
    setSku("");
    setUrlKeywords("");
    setSlug("");
    setDescriptionFa("");
    setSlugTouched(false);
    setDescriptionTouched(false);
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">محصولات</h1>
        <p className="mt-1 text-sm text-muted">فهرست و ایجاد محصول جدید</p>
      </header>

      <section className="max-w-xl space-y-4 border border-line bg-white p-5">
        <h2 className="text-sm font-medium">ورود گروهی از فایل</h2>
        <p className="text-sm text-muted">
          قالب CSV را دانلود کنید، در Excel پر کنید و دوباره آپلود کنید.
        </p>
        <button
          type="button"
          onClick={() => void onDownloadTemplate()}
          className="border border-line px-4 py-2 text-sm hover:bg-paper"
        >
          دانلود قالب CSV
        </button>
        <form onSubmit={onImportCsv} className="space-y-3">
          <label className="block space-y-1 text-sm">
            <span>فایل CSV</span>
            <input
              type="file"
              accept=".csv,text/csv"
              onChange={(e) => setImportFile(e.target.files?.[0] ?? null)}
              className="mt-1 block w-full text-sm"
            />
          </label>
          <button
            type="submit"
            disabled={importing || !importFile}
            className="bg-ink px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            {importing ? "در حال ایجاد…" : "آپلود و ایجاد"}
          </button>
        </form>
        {importMessage ? <p className="text-sm text-muted">{importMessage}</p> : null}
        {importErrors.length > 0 ? (
          <ul className="max-h-40 space-y-1 overflow-y-auto text-sm text-muted">
            {importErrors.map((err) => (
              <li key={`${err.row}-${err.message}`}>
                ردیف {err.row}: {err.message}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <form onSubmit={onCreate} className="max-w-xl space-y-4 border border-line bg-white p-5">
        <h2 className="text-sm font-medium">ایجاد محصول</h2>
        <label className="block space-y-1 text-sm">
          <span>نام فارسی</span>
          <input
            name="nameFa"
            required
            value={nameFa}
            onChange={(e) => setNameFa(e.target.value)}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>دسته</span>
          <select
            name="categoryId"
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="" disabled>
              انتخاب دسته
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>تأمین‌کننده</span>
          <select
            name="supplierId"
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
            defaultValue=""
          >
            <option value="" disabled>
              انتخاب تأمین‌کننده
            </option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nameFa}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>مبدأ</span>
          <select
            name="origin"
            required
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
            value={origin}
            onChange={(e) => setOrigin(e.target.value as ProductSeoOrigin)}
          >
            <option value="IMPORTED">وارداتی</option>
            <option value="DOMESTIC">داخلی</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>کد کالا</span>
          <input
            name="sku"
            required
            dir="ltr"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>برچسب URL (انگلیسی، اختیاری)</span>
          <input
            value={urlKeywords}
            onChange={(e) => setUrlKeywords(e.target.value)}
            dir="ltr"
            placeholder="modern-brass-120"
            className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>نامک (URL)</span>
          <input
            name="slug"
            required
            dir="ltr"
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
            className="w-full border border-line px-3 py-2 text-left outline-none focus:border-accent"
          />
          <span className="text-xs text-muted">پیشنهاد خودکار — قابل ویرایش</span>
        </label>
        <label className="block space-y-1 text-sm">
          <span>توضیحات</span>
          <textarea
            name="descriptionFa"
            required
            rows={3}
            value={descriptionFa}
            onChange={(e) => {
              setDescriptionTouched(true);
              setDescriptionFa(e.target.value);
            }}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
          <span className="text-xs text-muted">پیشنهاد خودکار — قابل ویرایش</span>
        </label>
        <label className="block space-y-1 text-sm">
          <span>قیمت خرید (ریال)</span>
          <input
            name="purchasePriceMinor"
            required
            type="number"
            min={0}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>قیمت فروش (ریال)</span>
          <input
            name="priceMinor"
            required
            type="number"
            min={0}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span>موجودی اولیه (اختیاری)</span>
          <input
            name="onHand"
            type="number"
            min={0}
            className="w-full border border-line px-3 py-2 outline-none focus:border-accent"
          />
        </label>
        <label className="block space-y-1 text-sm text-muted">
          <span>تصویر محصول (اختیاری، قابل افزودن بعداً)</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onUpload}
            disabled={uploading}
            className="mt-1 block w-full text-sm"
          />
        </label>
        {imageUrl ? (
          <p className="truncate text-xs text-muted" dir="ltr">
            {imageUrl}
          </p>
        ) : null}
        <button type="submit" className="bg-ink px-4 py-2 text-sm text-white">
          ذخیره
        </button>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
      </form>

      {editing ? (
        <section className="max-w-2xl space-y-4 admin-card p-5">
          <h2 className="text-sm font-medium">ویرایش محصول</h2>
          <p className="text-xs text-muted" dir="ltr">
            {editing.slug}
          </p>
          <div className="flex flex-wrap gap-1 border-b border-line pb-2">
            {(
              [
                ["general", "عمومی"],
                ["pricing", "قیمت"],
                ["specs", "مشخصات"],
                ["media", "رسانه"],
                ["seo", "سئو"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setEditTab(id)}
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  editTab === id ? "bg-teal-950 text-white" : "text-muted hover:bg-sand/50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {editTab === "general" ? (
            <div className="space-y-3">
              <label className="block space-y-1 text-sm">
                <span>نام</span>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="admin-input"
                />
              </label>
              <label className="block space-y-1 text-sm">
                <span>توضیحات</span>
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={4}
                  className="admin-input"
                />
              </label>
            </div>
          ) : null}

          {editTab === "pricing" ? (
            <p className="text-sm text-muted">
              قیمت خرید/فروش فعلی: {formatMoney(editing.purchasePrice?.amountMinor)} /{" "}
              {formatMoney(editing.price?.amountMinor)}. برای تغییر عمده از{" "}
              <Link href="/suppliers" className="text-teal-800 underline underline-offset-2">
                تأمین‌کنندگان
              </Link>{" "}
              استفاده کنید.
            </p>
          ) : null}

          {editTab === "specs" ? (
            <div className="space-y-2 text-sm text-muted">
              <p>دسته: {editing.attributes?.family ?? "—"}</p>
              <p>سبک: {editing.attributes?.style ?? "—"}</p>
              <p>مبدأ: {editing.attributes?.origin ?? "—"}</p>
              <label className="block space-y-1 text-ink">
                <span>یادداشت داخلی SKU</span>
                <input
                  value={editSkuNote}
                  onChange={(e) => setEditSkuNote(e.target.value)}
                  className="admin-input"
                  placeholder="اختیاری"
                />
              </label>
            </div>
          ) : null}

          {editTab === "media" ? (
            <div className="space-y-3">
              {editMediaUrl ? (
                <img src={editMediaUrl} alt="" className="aspect-video w-full rounded-xl object-cover" />
              ) : (
                <p className="text-sm text-muted">تصویر جدیدی انتخاب نشده.</p>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const asset = await api.uploadMedia(file, { folder: "products" });
                    setEditMediaUrl(asset.url);
                    setEditMediaId(asset.id);
                  } catch (err) {
                    setListMessage(formatAdminError(err, "آپلود ناموفق بود."));
                  } finally {
                    e.target.value = "";
                  }
                }}
              />
            </div>
          ) : null}

          {editTab === "seo" ? (
            <label className="block space-y-1 text-sm">
              <span>کلمات کلیدی URL / سئو</span>
              <input
                value={editSeoKeywords}
                onChange={(e) => setEditSeoKeywords(e.target.value)}
                className="admin-input"
                dir="ltr"
              />
              <span className="admin-help">نامک فعلی: {editing.slug}</span>
            </label>
          ) : null}

          <div className="flex gap-2">
            <button
              type="button"
              disabled={editSaving}
              onClick={async () => {
                setEditSaving(true);
                setListMessage("");
                try {
                  await api.updateProduct(editing.id, {
                    nameFa: editName,
                    descriptionFa: editDescription,
                    ...(editMediaId ? { imageMediaId: editMediaId } : {}),
                  });
                  setEditing(null);
                  setEditMediaId("");
                  setEditMediaUrl("");
                  setListMessage("محصول به‌روزرسانی شد.");
                  await refresh();
                } catch (err) {
                  setListMessage(formatAdminError(err, "ویرایش ناموفق بود."));
                } finally {
                  setEditSaving(false);
                }
              }}
              className="btn-primary"
            >
              {editSaving ? "…" : "ذخیره تغییرات"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setEditTab("general");
              }}
              className="btn-secondary"
            >
              انصراف
            </button>
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-3 text-sm font-medium">فهرست</h2>
        {listMessage ? <p className="mb-3 text-sm text-muted">{listMessage}</p> : null}
        {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}
        {error ? <p className="text-sm text-muted">{error}</p> : null}
        {!loading && !error ? (
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full text-sm">
              <thead className="border-b border-line text-muted">
                <tr>
                  <th className="px-4 py-3 text-right font-medium">نام</th>
                  <th className="px-4 py-3 text-right font-medium">تأمین‌کننده</th>
                  <th className="px-4 py-3 text-right font-medium">دسته</th>
                  <th className="px-4 py-3 text-right font-medium">نوع</th>
                  <th className="px-4 py-3 text-right font-medium">مبدأ</th>
                  <th className="px-4 py-3 text-right font-medium">قیمت خرید</th>
                  <th className="px-4 py-3 text-right font-medium">قیمت فروش</th>
                  <th className="px-4 py-3 text-center font-medium w-20">ویرایش</th>
                  <th className="px-4 py-3 text-center font-medium w-16">حذف</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-6 text-muted">
                      محصولی نیست.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="border-b border-line last:border-0">
                      <td className="px-4 py-3">{p.name}</td>
                      <td className="px-4 py-3">{p.supplier?.name ?? "—"}</td>
                      <td className="px-4 py-3">{p.attributes?.family ?? "—"}</td>
                      <td className="px-4 py-3">{p.attributes?.style ?? "—"}</td>
                      <td className="px-4 py-3">{p.attributes?.origin ?? "—"}</td>
                      <td className="px-4 py-3">{formatMoney(p.purchasePrice?.amountMinor)}</td>
                      <td className="px-4 py-3">{formatMoney(p.price?.amountMinor)}</td>
                      <td className="px-4 py-3 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(p);
                            setEditName(p.name);
                            setEditDescription("");
                            setEditTab("general");
                            setEditSkuNote("");
                            setEditSeoKeywords("");
                            setEditMediaUrl("");
                            setEditMediaId("");
                          }}
                          className="rounded border border-line px-2 py-1 text-xs"
                        >
                          ویرایش
                        </button>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {confirmDeleteId === p.id ? (
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => void onDelete(p)}
                              disabled={deletingId === p.id}
                              className="rounded bg-red-600 px-2 py-1 text-xs text-white disabled:opacity-50"
                            >
                              {deletingId === p.id ? "…" : "بله"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              disabled={deletingId === p.id}
                              className="rounded border border-line px-2 py-1 text-xs disabled:opacity-50"
                            >
                              خیر
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(p.id)}
                            disabled={deletingId === p.id}
                            aria-label={`حذف ${p.name}`}
                            title="حذف"
                            className="inline-flex items-center justify-center rounded p-1.5 text-muted transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <TrashIcon />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function flattenLeafCategories(
  nodes: Category[],
  parentName?: string,
  acc: Array<Category & { label: string }> = [],
): Array<Category & { label: string }> {
  for (const node of nodes) {
    const children = (node as Category & { children?: Category[] }).children;
    if (children?.length) {
      flattenLeafCategories(children, node.name, acc);
    } else if (parentName) {
      acc.push({ ...node, label: `${parentName} · ${node.name}` });
    }
  }
  return acc;
}

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M4 7h16" strokeLinecap="round" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" strokeLinecap="round" />
      <path d="M10 11v6M14 11v6" strokeLinecap="round" />
      <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
