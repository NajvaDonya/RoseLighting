---
id: ADR-0001
locale: fa
status: accepted
---
# ADR-0001: مونولیت ماژولار
## زمینه و تصمیم
دامنه اولیه بیش از scaling مستقل به consistency تراکنشی و تغییر سریع نیاز دارد. یک NestJS modular monolith با مرز صریح domain/application/infrastructure استفاده می‌شود.
## پیامدها
تراکنش، test و operation ساده بر استقلال deploy می‌چربد. module contract محدود دارد، cyclic import و دسترسی table بین module ممنوع و outbox event منتشر می‌کند. استخراج نیازمند شواهد scaling/ownership و ADR جانشین است. boundary test و dependency graph تصمیم را enforce می‌کند.
