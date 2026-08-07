---
id: ADR-0002
locale: fa
status: accepted
---
# ADR-0002: PostgreSQL منبع حقیقت
## زمینه و تصمیم
سفارش، قیمت، reference هویت و transition به constraint و transaction پایدار نیاز دارد. PostgreSQL معتبر است؛ Redis، Elasticsearch، CDN و queue مشتق یا transport هستند.
## پیامدها
transaction، aggregate و outbox را باهم می‌نویسد. store مشتق باید rebuild، event تکراری را تحمل، freshness را نمایش و هرگز state پایدار را authorize نکند. هزینه replication/reindex در برابر یک نقطه reconciliation پذیرفته است. PITR، constraint، isolation test و restore تصمیم را verify می‌کند.
