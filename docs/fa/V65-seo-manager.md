---
id: V65
title: "مدیریت SEO"
locale: fa
direction: rtl
status: baseline
owner: Search Growth
version: 1.0.0
counterpart: "../en/V65-seo-manager.md"
---
# V65 — مدیریت SEO
## هدف
حاکمیت کشف‌پذیری فنی صحیح و بومی بدون تضمین رتبه.
## محدوده / اهداف خارج از محدوده
شامل metadata، canonical، robots، redirect، hreflang، sitemap، structured data و audit است. paid search و تضمین ranking خارج است.
## نقش‌ها
مدیر SEO سیاست؛ ویراستار محتوا؛ ناشر انتشار؛ توسعه‌دهنده template؛ تحلیلگر داده consent-safe و مدیر سامانه دسترسی را مالک است.
## چرخه عمر
`draft → validated → approved → active → superseded`؛ redirect برابر `proposed → tested → active → retired`.
## نیازمندی‌ها
- **CMS-65-FR-001:** هر URL قابل index باید در HTML سمت سرور یک canonical مطلق خودارجاع داشته باشد؛ canonical کنترل دسترسی نیست.
- **CMS-65-FR-002:** alternateهای locale باید کد معتبر زبان/منطقه، رابطه reciprocal و فقط برای fallback واقعی `x-default` داشته باشند.
- **CMS-65-FR-003:** `robots.txt` باید crawl را کنترل کند؛ `noindex` با robots meta یا `X-Robots-Tag` است و URL مسدود نباید به `noindex` متکی باشد.
- **CMS-65-FR-004:** sitemap XML فقط URL canonical، indexable و 200 دارد، `lastmod` دقیق و معنادار است و پیش از ۵۰٬۰۰۰ URL یا ۵۰ MB uncompressed تقسیم می‌شود.
- **CMS-65-FR-005:** redirect باید loop/chain را تشخیص و status دائمی را فقط برای جابه‌جایی پایدار به‌کار برد؛ محتوای حذف‌شده `404` یا `410` می‌دهد.
- **CMS-65-FR-006:** structured data باید با محتوای visible و راهنمای جاری schema پشتیبانی‌شده منطبق باشد؛ markup نامعتبر در موارد الزامی release را مسدود کند.
## قواعد کسب‌وکار و داده
- **CMS-65-BR-001:** search/filter/account/cart/checkout/admin پیش‌فرض non-indexable است؛ facet curated به intent یکتا و تأیید صریح نیاز دارد.
- pagination از `<a href>` قابل crawl و self-canonical استفاده کند و به `rel=next/prev` متکی نباشد؛ نسخه سیاست و override ممیزی شود.
## APIها
endpoint عمومی metadata/sitemap/robots و `/api/v1/admin/seo/policies`، `/redirects`، `/audits`؛ preview خروجی head و findingها را می‌دهد؛ update با `If-Match`.
## امنیت و حریم خصوصی
open redirect، header injection و تغییر سراسری بدون مجوز مسدود و bulk redirect نیازمند step-up است. PII هرگز در URL، sitemap یا search analytics نیست. consent بر داده رفتار first-party حاکم و داده aggregate Search Console محدود، retained و export-audited است.
## مشاهده‌پذیری
eligibility template، fetch/status sitemap، loop redirect، drift canonical/hreflang، خطای structured data، crawl 5xx و field Core Web Vitals شامل LCP، INP و CLS پایش شود.
## حالت‌های شکست
rule نامعتبر پیش از publish fail-closed؛ sitemap آخرین نسخه سالم؛ loop رد؛ outage provider داده را stale و mismatch renderer alert می‌کند.
## تست‌ها
golden test برای rendered head، crawler integration، graph status/redirect، limits sitemap، reciprocity hreflang، validation structured data، RBAC و privacy.
## پذیرش قابل‌اندازه‌گیری
- **CMS-65-AC-001:** ۱۰۰٪ صفحات indexable نمونه status 200، یک canonical و بدون `noindex` دارند.
- **CMS-65-AC-002:** drift در sitemap/canonical/hreflang حداکثر ۳۰ دقیقه‌ای کشف شود.
- **CMS-65-AC-003:** هیچ redirect chain در corpus انتشار بیش از یک hop نیست.
