---
id: ADR-0003
locale: fa
status: accepted
---
# ADR-0003: API-First
## زمینه و تصمیم
وب، automation و client آینده به interface مشترک و reviewپذیر نیاز دارند. OpenAPI پیش از implementation طراحی و baseline client تایپ‌شده، validation، example و contract test است.
## پیامدها
error ثابت، idempotency، pagination، locale، auth و compatibility صریح می‌شود. CI drift و شکستن consumer را کشف می‌کند. breaking change نسخه و migration می‌خواهد و تغییر additive نیز review می‌شود. تلاش طراحی بیشتر، ابهام integration را کم و کار مستقل client را ممکن می‌کند.
