---
id: V18
title: "راهبرد تست سازمانی"
locale: fa
direction: rtl
status: baseline
owner: Quality Engineering
version: 1.0.0
counterpart: "../en/V18-enterprise-testing-strategy.md"
---
# V18 — راهبرد تست سازمانی

## هدف و نتایج
شاهد مبتنی بر ریسک برای invariant تجاری، امنیت، privacy، accessibility و reliability. درصد کلی line coverage فقط diagnostic است و نباید شاهد کیفیت تلقی شود.

## محدوده و نقش‌ها
**در:** unit، property/mutation، integration، API/contract، E2E، accessibility/visual، security، performance، resilience، migration و AI evaluation. **خارج:** تکرار همه assertionها در همه layerها. developer شاهد component، QA strategy/journey، security abuse، SRE recovery/load و product مثال پذیرش را مالک است.

## نیازمندی‌های عملکردی
- **QLT-18-FR-001:** هر requirement تغییرکرده باید risk score از impact، likelihood، detectability و complexity و انتخاب تست مستند داشته باشد.
- **QLT-18-FR-002:** rule حیاتی pricing، inventory، authorization، payment، privacy و order-state باید branch/boundary و شاهد mutation-sensitive یا property/concurrency داشته باشد.
- **QLT-18-FR-003:** integration/API باید از زیرساخت disposable سازگار PostgreSQL/Redis استفاده کند؛ provider از sandbox contract-compliant یا fake قطعی ضبط‌شده در نبود sandbox.
- **QLT-18-FR-004:** E2E جریان حیاتی فارسی RTL موبایل/دسکتاپ را پوشش و layer پایین policy ترکیبی را پوشش دهد.

## قواعد کسب‌وکار
- **QLT-18-BR-001:** flaky test نقص است؛ quarantine owner، issue، expiry و signal دارد و critical gate با retry پنهان سبز نمی‌شود.
- **QLT-18-BR-002:** داده تست synthetic/minimized است؛ production data به anonymization و purpose مصوب نیاز دارد.

## داده/API/امنیت/مشاهده‌پذیری
dataset/fixture با provenance نسخه‌دار است. contract، OpenAPI، callback، idempotency، error، pagination و compatibility را می‌سنجد. CI duration، failure، flake، mutation score ماژول منتخب، escaped defect و requirement coverage را بدون secret/customer content منتشر می‌کند.

## شکست
sandbox unavailable از fake مصوب با limitation؛ nondeterminism با clock/random ثابت؛ drift محیط نتیجه را invalid؛ load بدون dataset/concurrency رد؛ invariant حیاتی failing مانع release.

## اعتبارسنجی
risk review، test review، mutation sample، seed replay، clean env، defect injection، migration rehearsal، screen reader دستی و chaos/game day.

## معیار پذیرش قابل‌اندازه‌گیری
- **QLT-18-AC-001:** ۱۰۰٪ requirement حیاتی release شاهد passing یا exception زمان‌دار مصوب دارد.
- **QLT-18-AC-002:** ماژول rule حیاتی تغییرکرده ≥۹۰٪ branch coverage و threshold mutation مصوب (ابتدا ≥۷۰٪) دارد؛ mutant پرریسک بررسی می‌شود و threshold جای scenario review نیست.
- **QLT-18-AC-003:** flake rate suite حیاتی main در ۳۰ روز <۰.۵٪ و quarantine حیاتی بیش از ۷ روز نیست.
- **QLT-18-AC-004:** گزارش performance، build/environment/dataset/concurrency/warm-up/duration/p50/p95/p99/error/saturation را نام می‌برد.

## وابستگی و ردیابی
وابسته به V01–V17 و V19–V20. FR-001→risk matrix؛ FR-002→policy/mutation؛ FR-003→environment/contracts؛ FR-004→Playwright/a11y.
