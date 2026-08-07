---
id: V02
title: "مشخصات معماری"
locale: fa
direction: rtl
status: baseline
owner: Architecture
version: 1.0.0
counterpart: "../en/V02-architecture-specification.md"
---

# V02 — مشخصات معماری

## هدف، نتیجه و محدوده
مرزهای قابل‌استقرار برای صحت و تکامل را تعیین می‌کند. فاز اول monorepo تایپ‌اسکریپت است: وب‌سایت/پنل Next.js، modular monolith با NestJS، PostgreSQL مرجع، Redis برای cache/هماهنگی موقت و BullMQ برای async. استخراج microservice تا وجود فشار اندازه‌گیری‌شده مقیاس، isolation یا استقلال تیم خارج از محدوده است.

## نقش‌ها
clientها قرارداد API را فراخوانی می‌کنند؛ bounded context مالک use case و جدول خود است؛ worker پیام نسخه‌دار می‌گیرد؛ adapter وابستگی provider را جدا می‌کند؛ اپراتور با runbook استقرار و بازیابی می‌کند.

```mermaid
flowchart LR
  Web[Next.js Website] --> API[NestJS API]
  Admin[Next.js Admin] --> API
  API --> PG[(PostgreSQL)]
  API --> Redis[(Redis)]
  API --> Outbox[(Outbox)]
  Outbox --> Workers[BullMQ Workers]
  Workers --> Providers[External Providers]
```

## نیازمندی‌های عملکردی
- **PRD-02-FR-001:** هر bounded context باید مرز domain، application، infrastructure، presentation و persistence خود را داشته باشد.
- **PRD-02-FR-002:** همکاری بین context فقط با application interface، query منتشرشده یا domain event نسخه‌دار انجام شود، نه دسترسی مستقیم جدول.
- **PRD-02-FR-003:** side effect پایدار باید transactional outbox و consumer idempotent داشته باشد.
- **PRD-02-FR-004:** داده حساس به authentication نباید وارد cache مشترک Next.js یا Redis شود.

## قواعد کسب‌وکار و معماری
- **PRD-02-BR-001:** PostgreSQL مرجع است؛ projectionهای Redis/search/analytics باید rebuildable باشند.
- **PRD-02-BR-002:** domain به framework/ORM وابسته نیست؛ use case لایه application مالک authorization و transaction است.
- **PRD-02-BR-003:** استخراج service فقط با ADR شامل فایده اندازه‌گیری‌شده، contract، مالکیت داده، failure model و migration مجاز است.

## داده، API، امنیت و مشاهده‌پذیری
UUID، UTC، foreign key و optimistic version استانداردند. OpenAPI منبع contract و breaking change نیازمند compatibility است. trust boundary شامل browser، API، DB، Redis، worker، object storage و provider است. trace/correlation در HTTP، SQL، queue و provider منتقل می‌شود. SLO هر journey با p50/p95/p99 و error-budget burn سنجیده می‌شود، نه ادعای latency عمومی.

## شکست و اعتبارسنجی
حذف Redis فقط performance را کاهش می‌دهد؛ duplicate صف deduplicate می‌شود؛ provider از timeout/circuit/retry محدود استفاده می‌کند؛ deploy جزئی backward compatible است؛ migration با forward recovery اصلاح می‌شود. dependency test، outbox crash/replay، cache-loss drill، contract، migration rehearsal و load production-like الزامی است.

## معیارهای پذیرش قابل‌اندازه‌گیری
- **PRD-02-AC-001:** بررسی static هیچ import ممنوع بین context یا domain→framework گزارش نکند.
- **PRD-02-AC-002:** در ۱۰٬۰۰۰ crash/replay تزریق‌شده هر event دقیقاً یک اثر تجاری و trace کامل داشته باشد.
- **PRD-02-AC-003:** حذف Redis زیر بار هیچ داده پایدار یا authorization را از بین نبرد و throughput ظرف ۱۵ دقیقه به ≥۹۵٪ baseline برسد.
- **PRD-02-AC-004:** هر component production پیش از launch readiness/liveness، owner، dashboard، alert و runbook داشته باشد.

## وابستگی و ردیابی
وابسته به V01، V03، V05، V15–V17 و ADRهای modular monolith، مرجع بودن PostgreSQL و API-first است. FR-001/002→dependency tests؛ FR-003→outbox integration؛ FR-004→cache security tests.
