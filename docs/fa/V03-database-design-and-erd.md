---
id: V03
title: "طراحی پایگاه داده و ERD"
locale: fa
direction: rtl
status: baseline
owner: Data Architecture
version: 1.0.0
counterpart: "../en/V03-database-design-and-erd.md"
---

# V03 — طراحی پایگاه داده و ERD

## هدف، نتیجه و محدوده
مالکیت relational، invariant، index و تکامل امن Identity، Catalog، Pricing، Inventory، Commerce، Ordering، Fulfilment، Content، AI و Platform را تعریف می‌کند. projection جست‌وجو/تحلیل و tuning بدون نیاز اندازه‌گیری‌شده خارج از محدوده است.

## نقش‌ها
use case از repository مالک transaction می‌کند؛ migration schema/backfill را اجرا می‌کند؛ تحلیلگر projection حکمرانی‌شده می‌خواند؛ اپراتور restore می‌کند؛ هیچ module جدول module دیگر را مستقیم نمی‌خواند.

```mermaid
erDiagram
  USER ||--o{ ORDER : places
  CATEGORY ||--o{ PRODUCT : classifies
  PRODUCT ||--|{ PRODUCT_VARIANT : has
  PRODUCT_VARIANT ||--o{ INVENTORY : stocked
  WAREHOUSE ||--o{ INVENTORY : contains
  CART ||--o{ CART_ITEM : contains
  ORDER ||--|{ ORDER_ITEM : snapshots
  ORDER ||--o{ PAYMENT : attempts
  ORDER ||--o{ SHIPMENT : fulfills
  USER ||--o{ VISUALIZER_PROJECT : owns
  VISUALIZER_PROJECT ||--o{ AI_RUN : executes
```

## نیازمندی‌های عملکردی
- **PRD-03-FR-001:** جدول تجاری باید UUID، زمان audit با UTC، status صریح و در ویرایش concurrent نسخه داشته باشد.
- **PRD-03-FR-002:** cycle دسته، موجودی منفی، SKU/event تکراری و transition نامعتبر باید با constraint و policy رد شود.
- **PRD-03-FR-003:** ردیف سفارش و رکورد مالی snapshot تغییرناپذیر را حفظ کند؛ اصلاح با reversal/adjustment باشد.
- **PRD-03-FR-004:** migration باید expand/migrate/contract، backfill قابل resume/اندازه‌گیری و forward recovery داشته باشد.

## قواعد کسب‌وکار
- **PRD-03-BR-001:** موجودی قابل‌عرضه برابر on-hand منهای reservation فعال است و منفی نمی‌شود.
- **PRD-03-BR-002:** انتشار محصول به دسته فعال، variant قابل‌فروش، media و قیمت معتبر نیاز دارد.
- **PRD-03-BR-003:** حذف foreign key پیش‌فرض `RESTRICT` است؛ soft delete فقط با use case بازیابی مجاز است.

## داده، API، امنیت و مشاهده‌پذیری
طبقه‌بندی PII دسترسی ستون، encryption، retention و anonymization را تعیین می‌کند. API query sorting allow-list و tiebreaker یکتا دارد. هر index باید query نام‌دار داشته و با `EXPLAIN (ANALYZE, BUFFERS)` روی حجم production-like اعتبارسنجی شود؛ index حدسی ممنوع است. slow-query percentile، lock wait، pool saturation، replication lag، dead tuple، migration و constraint failure بدون مقدار حساس پایش می‌شود.

## شکست و اعتبارسنجی
deadlock فقط transaction کامل idempotent را retry می‌کند؛ migration پرخطر pause می‌شود؛ callback تکراری به unique key برخورد و نتیجه قبلی replay می‌کند؛ backfill از checkpoint ادامه می‌یابد؛ restore invariant را می‌سنجد. تست constraint، reservation concurrent/property، migration rehearsal، query plan، PITR، retention و مرز module لازم است.

## معیارهای پذیرش قابل‌اندازه‌گیری
- **PRD-03-AC-001:** روی dataset production-like، query حیاتی بودجه p95/p99 خود را رعایت کند و scan کامل جدول بزرگ بدون تأیید plan نداشته باشد.
- **PRD-03-AC-002:** ۱۰۰ اجرای concurrent رزرو هیچ موجودی منفی یا oversell نسازد.
- **PRD-03-AC-003:** هر migration تحلیل lock، batch/rate، resumability، backup و rehearsal داشته و طبق RTO runbook به schema سازگار برسد.
- **PRD-03-AC-004:** restore فصلی RPO/RTO را اثبات و order/payment/inventory را بدون اختلاف توضیح‌نشده reconcile کند.

## وابستگی و ردیابی
وابسته به V02، policyهای V09–V14، امنیت V15 و بازیابی V16–V17 است. FR-001/002→schema/concurrency؛ FR-003→ledger؛ FR-004→migration rehearsal. استثنای schema نیازمند ADR است.
