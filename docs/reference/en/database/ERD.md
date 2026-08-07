---
id: REF-DB-ERD
locale: en
---

# ERD

RCP Phase-1 baseline (no mandatory multi-tenancy):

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

Foreign keys default to `RESTRICT`. Inventory `onHand`/`reserved` must stay non-negative (enforced in application transactions and DB checks in migrations). Soft delete applies to catalog entities where restoration is meaningful. The executable baseline is [schema.prisma](../../../shared/schema.prisma).
