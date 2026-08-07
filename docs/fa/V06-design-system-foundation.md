---
id: V06
title: "مبانی سیستم طراحی"
locale: fa
direction: rtl
status: baseline
owner: Design Platform
version: 1.0.0
counterpart: "../en/V06-design-system-foundation.md"
---
# V06 — مبانی سیستم طراحی
## هدف/نتیجه
token معنایی و component قابل‌استفاده‌مجدد، accessible و RTL-first.
## محدوده/نقش‌ها
**در:** رنگ، تایپوگرافی، فاصله، motion، theme، primitive، form و مستندات. **خارج:** جریان تجاری صفحه. طراح semantic را مالک، مهندس پیاده‌ساز، localization اعتبارسنج فارسی و کاربران شامل keyboard/assistive هستند.
## نیازمندی/قواعد
- **PLT-06-FR-001:** component باید token معنایی و logical property برای RTL داشته باشد.
- **PLT-06-FR-002:** form باید label، error، focus order، loading، disabled و success را ارائه کند.
- **PLT-06-BR-001:** WCAG 2.2 AA baseline است؛ رنگ تنها نشانگر نیست و motion به preference احترام می‌گذارد.
## داده/API/امنیت/مشاهده‌پذیری
component نباید ضمنی analytics بفرستد یا HTML پاک‌نشده render کند. package versioned و telemetry بدون مقدار فیلد است.
## شکست
ترجمه ناقص fallback آشکار؛ regression token شکست CI؛ focus پس از dialog برمی‌گردد؛ state ناشناخته semantic HTML می‌شود.
## اعتبارسنجی/پذیرش
unit، Storybook، axe، keyboard/screen-reader، visual RTL و contrast.
- **PLT-06-AC-001:** component حیاتی ۱۰۰٪ state مستند و صفر finding serious/critical axe دارد.
- **PLT-06-AC-002:** snapshot فارسی/انگلیسی baseline موبایل/دسکتاپ را پاس کند.
## وابستگی/ردیابی
وابسته به V01، V07–V08 و policy بومی‌سازی. FR-001→visual؛ FR-002→a11y.
