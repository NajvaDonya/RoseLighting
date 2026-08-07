---
id: REF-ARCH-DOMAIN
locale: fa
---
# مدل دامنه

RoseLighting (RCP) یک پلتفرم تجارت B2C است: کاربران محصولات کاتالوگ را مرور می‌کنند، سبد را مدیریت می‌کنند و سفارش ثبت می‌کنند. سفارش در لحظه ثبت snapshot تجاری می‌گیرد و مسیر `PLACED → PAID → PREPARING → SHIPPED → COMPLETED|CANCELLED` را طی می‌کند؛ حالت‌های نهایی بدون جریان جبران حاکمیتی باز نمی‌شوند.

PostgreSQL معتبر است. commandها مجوز، version و transition را اتمیک validate می‌کنند و outbox رویداد صف و جست‌وجو را به‌روز می‌کند.

شناسه UUID opaque، پول minor unit صحیح با ISO currency و زمان UTC است. تست‌ها transition، concurrency و انتشار event را پوشش می‌دهند.
