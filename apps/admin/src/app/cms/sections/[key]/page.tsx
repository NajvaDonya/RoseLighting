"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Monitor, Smartphone, Tablet } from "lucide-react";
import { HeroPreview } from "@/components/cms/HeroPreview";
import { MediaField } from "@/components/cms/MediaField";
import { MediaPickerModal } from "@/components/cms/MediaPickerModal";
import { UnsavedChangesGuard } from "@/components/cms/UnsavedChangesGuard";
import {
  api,
  formatAdminError,
  type CmsRevision,
  type CmsSectionRow,
  type MediaAsset,
} from "@/lib/api";
import {
  CMS_SECTION_META,
  normalizeGenericPayload,
  normalizeHeroPayload,
  validateHero,
  type GenericBlockPayload,
  type HeroPayload,
} from "@/lib/cms-sections";

type Tab = "content" | "settings" | "style" | "advanced";
type Device = "desktop" | "tablet" | "mobile";
type PickerTarget = "image" | "mobile" | null;

export default function CmsSectionEditorPage() {
  const params = useParams<{ key: string }>();
  const key = params.key;
  const router = useRouter();
  const meta = CMS_SECTION_META[key];

  const [section, setSection] = useState<CmsSectionRow | null>(null);
  const [allSections, setAllSections] = useState<CmsSectionRow[]>([]);
  const [hero, setHero] = useState<HeroPayload>(normalizeHeroPayload({}));
  const [generic, setGeneric] = useState<GenericBlockPayload>(normalizeGenericPayload(key, {}));
  const [tab, setTab] = useState<Tab>("content");
  const [device, setDevice] = useState<Device>("desktop");
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<string[]>([]);
  const [picker, setPicker] = useState<PickerTarget>(null);
  const [revisions, setRevisions] = useState<CmsRevision[]>([]);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  const isHero = key === "hero";

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [one, list, revs] = await Promise.all([
        api.getCmsSection(key),
        api.listCmsSections(),
        api.listCmsRevisions(key).catch(() => ({ data: [] as CmsRevision[] })),
      ]);
      setSection(one);
      setAllSections(list.data ?? []);
      setRevisions(revs.data ?? []);
      if (one.key === "hero") {
        setHero(normalizeHeroPayload(one.payload));
      } else {
        setGeneric(normalizeGenericPayload(one.key, one.payload));
      }
      setDirty(false);
    } catch (err) {
      setError(formatAdminError(err, "بارگذاری بخش ناموفق بود."));
    } finally {
      setLoading(false);
    }
  }, [key]);

  useEffect(() => {
    void load();
  }, [load]);

  const payloadSnapshot = useMemo(() => {
    if (isHero) {
      const lines = (hero.headline ?? "").split("\n").filter(Boolean);
      return { ...hero, headlineLines: lines };
    }
    return generic;
  }, [generic, hero, isHero]);

  function markDirty() {
    setDirty(true);
    setMessage("");
  }

  async function save(status?: "DRAFT" | "PUBLISHED", note?: string) {
    if (isHero) {
      const errs = validateHero(hero);
      setFieldErrors(errs);
      if (errs.length) {
        setError("لطفاً خطاهای فرم را برطرف کنید.");
        setTab("content");
        return;
      }
    }
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const nextStatus = status ?? section?.status ?? "DRAFT";
      const updated = await api.upsertCmsSection(key, {
        title: meta?.label ?? section?.title ?? key,
        payload: payloadSnapshot as Record<string, unknown>,
        status: nextStatus,
        enabled: section?.enabled ?? true,
        revisionNote: note ?? (status === "PUBLISHED" ? "انتشار" : "ذخیره پیش‌نویس"),
      });
      setSection(updated);
      setDirty(false);
      setMessage(
        nextStatus === "PUBLISHED" ? "منتشر شد و در سایت نمایش داده می‌شود." : "پیش‌نویس ذخیره شد.",
      );
      const revs = await api.listCmsRevisions(key).catch(() => ({ data: [] as CmsRevision[] }));
      setRevisions(revs.data ?? []);
    } catch (err) {
      setError(formatAdminError(err, "ذخیره ناموفق بود."));
    } finally {
      setSaving(false);
    }
  }

  async function unpublish() {
    await save("DRAFT", "لغو انتشار");
  }

  function requestNavigate(href: string) {
    if (!dirty) {
      router.push(href);
      return;
    }
    setPendingHref(href);
    setLeaveOpen(true);
  }

  function onMediaSelect(asset: MediaAsset) {
    if (isHero) {
      if (picker === "mobile") {
        setHero((h) => ({ ...h, mobileImageUrl: asset.url, mobileImageMediaId: asset.id }));
      } else {
        setHero((h) => ({ ...h, imageUrl: asset.url, imageMediaId: asset.id }));
      }
    } else {
      setGeneric((g) => ({ ...g, imageUrl: asset.url, imageMediaId: asset.id }));
    }
    markDirty();
    setPicker(null);
  }

  if (!meta) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-red-700">کلید بخش نامعتبر است.</p>
        <Link href="/cms" className="btn-secondary">
          بازگشت
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <UnsavedChangesGuard when={dirty} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button type="button" className="btn-ghost" onClick={() => requestNavigate("/cms")}>
            <ArrowRight className="h-4 w-4" />
            بخش‌ها
          </button>
          <div>
            <h1 className="text-xl font-semibold text-ink">{meta.label}</h1>
            <p className="text-xs text-muted" dir="ltr">
              {key}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn-secondary"
            disabled={saving || !dirty}
            onClick={() => void save("DRAFT")}
          >
            ذخیره پیش‌نویس
          </button>
          <button
            type="button"
            className="btn-primary"
            disabled={saving}
            onClick={() => void save("PUBLISHED")}
          >
            انتشار
          </button>
          {section?.status === "PUBLISHED" ? (
            <button
              type="button"
              className="btn-ghost"
              disabled={saving}
              onClick={() => void unpublish()}
            >
              لغو انتشار
            </button>
          ) : null}
          <a
            href={process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            پیش‌نمایش سایت
          </a>
        </div>
      </div>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {message ? <p className="text-sm text-teal-800">{message}</p> : null}
      {fieldErrors.length ? (
        <ul className="list-disc pr-5 text-sm text-red-700">
          {fieldErrors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      ) : null}
      {loading ? <p className="text-sm text-muted">در حال بارگذاری…</p> : null}

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_240px]">
        {/* Preview — left in RTL reading (second visually on LTR; first col in RTL grid start) */}
        <aside className="order-2 space-y-3 xl:order-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink">پیش‌نمایش زنده</p>
            <div className="flex gap-1 rounded-xl border border-line bg-white p-1">
              {(
                [
                  ["desktop", Monitor],
                  ["tablet", Tablet],
                  ["mobile", Smartphone],
                ] as const
              ).map(([d, Icon]) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDevice(d)}
                  className={`rounded-lg p-2 ${device === d ? "bg-teal-950 text-white" : "text-muted"}`}
                  aria-label={d}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-auto rounded-2xl border border-line bg-sand/40 p-4">
            {isHero ? (
              <HeroPreview payload={hero} device={device} />
            ) : (
              <div className="mx-auto max-w-md rounded-2xl bg-teal-950 p-8 text-white">
                <p className="text-[0.65rem] tracking-widest text-white/50">{generic.eyebrow}</p>
                <p className="mt-3 text-2xl font-light">{generic.headline}</p>
                <p className="mt-3 text-sm leading-7 text-white/70">{generic.subcopy}</p>
                {generic.ctaLabel ? (
                  <span className="mt-6 inline-block rounded-full bg-white px-4 py-2 text-xs text-teal-950">
                    {generic.ctaLabel}
                  </span>
                ) : null}
              </div>
            )}
          </div>
        </aside>

        {/* Center editor */}
        <section className="order-1 admin-card overflow-hidden xl:order-2">
          <div className="flex flex-wrap gap-1 border-b border-line bg-paper px-3 py-2">
            {(
              [
                ["content", "محتوا"],
                ["settings", "تنظیمات"],
                ["style", "استایل"],
                ["advanced", "پیشرفته"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  tab === id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="space-y-5 p-5">
            {tab === "content" && isHero ? (
              <>
                <Field
                  label="ابرو"
                  value={hero.eyebrow ?? ""}
                  max={80}
                  onChange={(v) => {
                    setHero((h) => ({ ...h, eyebrow: v }));
                    markDirty();
                  }}
                />
                <div>
                  <label className="admin-label">عنوان اصلی</label>
                  <textarea
                    className="admin-input min-h-[96px]"
                    value={hero.headline ?? ""}
                    maxLength={160}
                    onChange={(e) => {
                      setHero((h) => ({ ...h, headline: e.target.value }));
                      markDirty();
                    }}
                  />
                  <p className="admin-help">هر خط، یک سطر عنوان می‌شود · {(hero.headline ?? "").length}/160</p>
                </div>
                <div>
                  <label className="admin-label">زیرعنوان</label>
                  <textarea
                    className="admin-input min-h-[100px]"
                    value={hero.subcopy ?? ""}
                    maxLength={400}
                    onChange={(e) => {
                      setHero((h) => ({ ...h, subcopy: e.target.value }));
                      markDirty();
                    }}
                  />
                  <p className="admin-help">{(hero.subcopy ?? "").length}/400</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="متن دکمه"
                    value={hero.ctaLabel ?? ""}
                    onChange={(v) => {
                      setHero((h) => ({ ...h, ctaLabel: v }));
                      markDirty();
                    }}
                  />
                  <Field
                    label="لینک دکمه"
                    value={hero.ctaHref ?? ""}
                    dir="ltr"
                    onChange={(v) => {
                      setHero((h) => ({ ...h, ctaHref: v }));
                      markDirty();
                    }}
                  />
                  <Field
                    label="متن دکمه دوم"
                    value={hero.secondaryCtaLabel ?? ""}
                    onChange={(v) => {
                      setHero((h) => ({ ...h, secondaryCtaLabel: v }));
                      markDirty();
                    }}
                  />
                  <Field
                    label="لینک دکمه دوم"
                    value={hero.secondaryCtaHref ?? ""}
                    dir="ltr"
                    onChange={(v) => {
                      setHero((h) => ({ ...h, secondaryCtaHref: v }));
                      markDirty();
                    }}
                  />
                </div>
                <MediaField
                  label="تصویر اصلی"
                  url={hero.imageUrl}
                  onPick={() => setPicker("image")}
                  onClear={() => {
                    setHero((h) => ({ ...h, imageUrl: undefined, imageMediaId: undefined }));
                    markDirty();
                  }}
                />
                <MediaField
                  label="تصویر موبایل"
                  url={hero.mobileImageUrl}
                  onPick={() => setPicker("mobile")}
                  onClear={() => {
                    setHero((h) => ({
                      ...h,
                      mobileImageUrl: undefined,
                      mobileImageMediaId: undefined,
                    }));
                    markDirty();
                  }}
                />
              </>
            ) : null}

            {tab === "content" && !isHero ? (
              <>
                <Field
                  label="ابرو"
                  value={generic.eyebrow ?? ""}
                  onChange={(v) => {
                    setGeneric((g) => ({ ...g, eyebrow: v }));
                    markDirty();
                  }}
                />
                <Field
                  label="عنوان"
                  value={generic.headline ?? ""}
                  onChange={(v) => {
                    setGeneric((g) => ({ ...g, headline: v }));
                    markDirty();
                  }}
                />
                <div>
                  <label className="admin-label">متن</label>
                  <textarea
                    className="admin-input min-h-[100px]"
                    value={generic.subcopy ?? ""}
                    onChange={(e) => {
                      setGeneric((g) => ({ ...g, subcopy: e.target.value }));
                      markDirty();
                    }}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="متن دکمه"
                    value={generic.ctaLabel ?? ""}
                    onChange={(v) => {
                      setGeneric((g) => ({ ...g, ctaLabel: v }));
                      markDirty();
                    }}
                  />
                  <Field
                    label="لینک دکمه"
                    value={generic.ctaHref ?? ""}
                    dir="ltr"
                    onChange={(v) => {
                      setGeneric((g) => ({ ...g, ctaHref: v }));
                      markDirty();
                    }}
                  />
                </div>
                <MediaField
                  label="تصویر"
                  url={generic.imageUrl}
                  onPick={() => setPicker("image")}
                  onClear={() => {
                    setGeneric((g) => ({ ...g, imageUrl: undefined, imageMediaId: undefined }));
                    markDirty();
                  }}
                />
                {key === "testimonials" ? (
                  <div className="space-y-3">
                    <p className="admin-label">نظرات</p>
                    {(generic.items ?? []).map((item, idx) => (
                      <div key={idx} className="rounded-xl border border-line p-3 space-y-2">
                        <textarea
                          className="admin-input"
                          placeholder="نقل‌قول"
                          value={item.quote ?? ""}
                          onChange={(e) => {
                            const items = [...(generic.items ?? [])];
                            items[idx] = { ...items[idx], quote: e.target.value };
                            setGeneric((g) => ({ ...g, items }));
                            markDirty();
                          }}
                        />
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            className="admin-input"
                            placeholder="نام"
                            value={item.name ?? ""}
                            onChange={(e) => {
                              const items = [...(generic.items ?? [])];
                              items[idx] = { ...items[idx], name: e.target.value };
                              setGeneric((g) => ({ ...g, items }));
                              markDirty();
                            }}
                          />
                          <input
                            className="admin-input"
                            placeholder="نقش"
                            value={item.role ?? ""}
                            onChange={(e) => {
                              const items = [...(generic.items ?? [])];
                              items[idx] = { ...items[idx], role: e.target.value };
                              setGeneric((g) => ({ ...g, items }));
                              markDirty();
                            }}
                          />
                        </div>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        setGeneric((g) => ({
                          ...g,
                          items: [...(g.items ?? []), { quote: "", name: "", role: "" }],
                        }));
                        markDirty();
                      }}
                    >
                      افزودن نظر
                    </button>
                  </div>
                ) : null}
              </>
            ) : null}

            {tab === "settings" ? (
              <div className="space-y-4">
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={section?.enabled ?? true}
                    onChange={(e) => {
                      setSection((s) => (s ? { ...s, enabled: e.target.checked } : s));
                      markDirty();
                    }}
                  />
                  بخش در صفحه خانه فعال باشد
                </label>
                <p className="text-xs text-muted">
                  وضعیت فعلی:{" "}
                  {section?.status === "PUBLISHED" ? "منتشرشده" : "پیش‌نویس"}
                </p>
              </div>
            ) : null}

            {tab === "style" && isHero ? (
              <div className="space-y-4">
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={hero.overlay !== false}
                    onChange={(e) => {
                      setHero((h) => ({ ...h, overlay: e.target.checked }));
                      markDirty();
                    }}
                  />
                  پوشش تیره روی تصویر
                </label>
                <div>
                  <label className="admin-label">تراز متن</label>
                  <select
                    className="admin-input"
                    value={hero.textAlign ?? "right"}
                    onChange={(e) => {
                      setHero((h) => ({
                        ...h,
                        textAlign: e.target.value as HeroPayload["textAlign"],
                      }));
                      markDirty();
                    }}
                  >
                    <option value="right">راست</option>
                    <option value="center">وسط</option>
                    <option value="left">چپ</option>
                  </select>
                </div>
              </div>
            ) : tab === "style" ? (
              <p className="text-sm text-muted">استایل این بخش از قالب سایت پیروی می‌کند.</p>
            ) : null}

            {tab === "advanced" ? (
              <div className="space-y-4">
                <p className="text-sm text-muted">نسخه‌های اخیر — بازیابی محتوا</p>
                <ul className="max-h-72 space-y-2 overflow-y-auto">
                  {revisions.map((r) => (
                    <li
                      key={r.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2 text-sm"
                    >
                      <div>
                        <p>{new Date(r.createdAt).toLocaleString("fa-IR")}</p>
                        <p className="text-xs text-muted">
                          {r.note || "—"} · {r.status === "PUBLISHED" ? "منتشر" : "پیش‌نویس"}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={async () => {
                          try {
                            const restored = await api.restoreCmsRevision(key, r.id);
                            setSection(restored);
                            if (isHero) setHero(normalizeHeroPayload(restored.payload));
                            else setGeneric(normalizeGenericPayload(key, restored.payload));
                            setDirty(false);
                            setMessage("نسخه بازیابی شد.");
                          } catch (err) {
                            setError(formatAdminError(err, "بازیابی ناموفق بود."));
                          }
                        }}
                      >
                        بازیابی
                      </button>
                    </li>
                  ))}
                  {!revisions.length ? (
                    <li className="text-sm text-muted">هنوز نسخه‌ای ثبت نشده.</li>
                  ) : null}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {/* Context rail */}
        <aside className="order-3 space-y-4">
          <div className="admin-card p-4 text-sm">
            <p className="font-medium text-ink">شناسه</p>
            <p className="mt-1 font-mono text-xs text-muted" dir="ltr">
              {section?.id ?? "—"}
            </p>
            <p className="mt-4 font-medium text-ink">وضعیت</p>
            <p className="mt-1 text-muted">
              {section?.status === "PUBLISHED" ? "منتشرشده" : "پیش‌نویس"}
              {section && !section.enabled ? " · غیرفعال" : ""}
            </p>
            <p className="mt-4 font-medium text-ink">آخرین بروزرسانی</p>
            <p className="mt-1 text-muted">
              {section ? new Date(section.updatedAt).toLocaleString("fa-IR") : "—"}
            </p>
            {dirty ? <p className="mt-4 text-xs text-amber-800">تغییرات ذخیره‌نشده</p> : null}
          </div>
          <div className="admin-card p-3">
            <p className="mb-2 px-1 text-xs font-medium text-muted">بخش‌های خانه</p>
            <ul className="max-h-[28rem] space-y-0.5 overflow-y-auto">
              {allSections.map((s) => (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => requestNavigate(`/cms/sections/${s.key}`)}
                    className={`w-full rounded-lg px-2 py-2 text-right text-sm ${
                      s.key === key ? "bg-teal-950 text-white" : "hover:bg-sand/60 text-ink"
                    }`}
                  >
                    {s.label || CMS_SECTION_META[s.key]?.label || s.key}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <MediaPickerModal
        open={picker !== null}
        onClose={() => setPicker(null)}
        onSelect={onMediaSelect}
      />

      {leaveOpen ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="بستن"
            onClick={() => setLeaveOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-soft">
            <h2 className="text-lg font-medium text-ink">تغییرات ذخیره‌نشده</h2>
            <p className="mt-2 text-sm text-muted">
              تغییرات شما ذخیره نشده‌اند. آیا می‌خواهید بدون ذخیره خارج شوید؟
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn-secondary" onClick={() => setLeaveOpen(false)}>
                ماندن
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setDirty(false);
                  setLeaveOpen(false);
                  if (pendingHref) router.push(pendingHref);
                }}
              >
                خروج بدون ذخیره
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  max,
  dir,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  max?: number;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>
      <label className="admin-label">{label}</label>
      <input
        className="admin-input"
        value={value}
        maxLength={max}
        dir={dir}
        onChange={(e) => onChange(e.target.value)}
      />
      {max ? <p className="admin-help">{value.length}/{max}</p> : null}
    </div>
  );
}
