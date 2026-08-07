---
id: REF-DEVOPS-DR
locale: fa
---
# بازیابی بحران
هدف Tier-1، RPO ۱۵ دقیقه و RTO ۴ ساعت است. backup رمز و immutable PostgreSQL/PITR و object cross-region و infrastructure/secret از سامانه کنترل‌شده بازتولید می‌شود. recovery incident را اعلام، write را freeze، نقطه سالم را restore، credential را rotate، count/checksum/total را reconcile، synthetic journey را اجرا و سپس traffic را باز می‌کند. تمرین شش‌ماهه target را سنجیده و finding طی ۳۰ روز بسته می‌شود.
