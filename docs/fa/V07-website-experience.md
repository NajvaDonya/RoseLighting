---
id: V07
title: "تجربه وب‌سایت"
locale: fa
direction: rtl
status: baseline
owner: Web Experience
version: 1.0.0
counterpart: "../en/V07-website-experience.md"
---
# V07 — تجربه وب‌سایت
## هدف/نتیجه
جریان کشف و خرید سریع، accessible و Persian-first.
## محدوده/نقش‌ها
**در:** خانه، navigation، محصول/دسته، search، cart/checkout، account/project. **خارج:** admin. بازدیدکننده کشف، مشتری معامله و همکار offer تأییدشده را مشاهده می‌کند.
## نیازمندی/قواعد
- **PLT-07-FR-001:** URL باید filter/pagination قابل‌اشتراک را نگه دارد و SSR محتوای معنادار بدهد.
- **PLT-07-FR-002:** cart، identity، price و availability پیش از commitment از API مرجع تازه شود.
- **PLT-07-BR-001:** cache عمومی نباید محتوای actor-specific داشته و باید tag/invalidation صریح داشته باشد.
## داده/API/امنیت/مشاهده‌پذیری
event رضایت‌دار و schema-versioned بدون PII خام است. CSRF/XSS کنترل، secret از URL حذف و Core Web Vitals، p50/p95/p99، error و conversion بر locale/device پایش می‌شود.
## شکست
خرابی API navigation و retry واضح را حفظ؛ قیمت قدیمی تأیید مجدد؛ media fallback accessible؛ session از دست‌رفته داده دیگری را افشا نمی‌کند.
## اعتبارسنجی/پذیرش
E2E RTL، accessibility، cache isolation، visual، SEO و performance.
- **PLT-07-AC-001:** در p75 field data، LCP ≤2.5s، INP ≤200ms و CLS ≤0.1 برای templateهای واجد شرایط.
- **PLT-07-AC-002:** جریان فارسی حیاتی WCAG 2.2 AA و تست cross-account cache را پاس کند.
## وابستگی/ردیابی
وابسته به V05–V06، V09–V12، V15 و V19. FR-001→routing E2E؛ FR-002→checkout.
