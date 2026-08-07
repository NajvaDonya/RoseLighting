---
id: REF-DB-INDEX
locale: fa
---
# راهبرد ایندکس
index با tenant و predicateهای equality آغاز و سپس range/sort می‌آید؛ unique invariant را enforce می‌کند. افزودن فقط با query plan اندازه‌گیری‌شده و تست production-scale است. selectivity، write amplification، size، lock و پوشش تکراری review و index بزرگ در صورت پشتیبانی concurrently ساخته شود. slow query، scan، bloat و index بلااستفاده alert و review فصلی مورد زائد را با migration برگشت‌پذیر حذف کند.
