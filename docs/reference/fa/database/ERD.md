---
id: REF-DB-ERD
locale: fa
direction: rtl
---

# ERD

خط مبنای فاز ۱ RCP (بدون multi-tenancy اجباری):

```mermaid
erDiagram
  USER ||--o{ ADDRESS : owns
  USER ||--o{ ORDER : places
  USER }o--o{ ROLE : assigned
  ROLE }o--o{ PERMISSION : grants
  CATEGORY ||--o{ CATEGORY : parent
  CATEGORY ||--o{ PRODUCT : classifies
  BRAND ||--o{ PRODUCT : brands
  PRODUCT ||--o{ PRODUCT_VARIANT : has
  PRODUCT_VARIANT ||--o{ INVENTORY : stocked
  WAREHOUSE ||--o{ INVENTORY : contains
  INVENTORY ||--o{ INVENTORY_MOVEMENT : ledger
  CART ||--o{ CART_ITEM : contains
  ORDER ||--|{ ORDER_ITEM : snapshots
  ORDER ||--o{ PAYMENT : paid_by
  ORDER ||--o{ SHIPMENT : fulfilled_by
```

Foreign keyها به‌صورت پیش‌فرض `RESTRICT` هستند. موجودی `onHand`/`reserved` نباید منفی شود. حذف نرم برای موجودیت‌های کاتالوگ اعمال می‌شود. مرجع اجرایی: [schema.prisma](../../../shared/schema.prisma).
