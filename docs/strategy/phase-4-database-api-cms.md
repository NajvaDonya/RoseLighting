# Phase 4 — Database + API + CMS

**Rose Lighting** · Documentation only · No implementation  
**Role:** Lead Backend Architect  
**Depends on:** Phases 1–3  
**Status:** Complete · Auto-advance to Phase 5  
**Sources:** `packages/database/prisma/schema.prisma`, `apps/api`, V03, V05, V12, `docs/shared/openapi.yaml`

---

## 1. Goals

Specify the data model and API boundaries required for Media Library, structured CMS, Collections, Wishlist, Search, Projects, SEO, and future i18n/multi-store—without writing migrations yet.

---

## 2. Current schema (existing)

Already present (runtime Prisma): User, Role, Permission, UserRole, RolePermission, RefreshToken, OtpChallenge, Category, Brand, Supplier, Product, ProductVariant, Warehouse, Inventory, InventoryMovement, Cart, CartItem, Address, Order, OrderItem, Payment, Shipment, MediaAsset, AuditLog, OutboxEvent, IdempotencyRecord, Setting.

**Gap:** No Collection, CmsSection, Wishlist, Project, SeoMetadata, MediaFolder, Lead, or focal-point fields on media.

---

## 3. Target ERD (conceptual)

```mermaid
erDiagram
  User ||--o{ UserRole : has
  Role ||--o{ RolePermission : grants
  Product ||--o{ ProductVariant : has
  Product }o--|| Category : belongs
  Product }o--o{ Collection : curated_in
  MediaAsset ||--o{ ProductImage : used_by
  MediaFolder ||--o{ MediaAsset : contains
  CmsSection ||--o{ CmsSectionRevision : versions
  CmsSection ||--o{ CmsSectionItem : contains
  Order ||--o{ OrderItem : includes
  Wishlist ||--o{ WishlistItem : contains
  Wishlist }o--o| User : owned_by
  Project ||--o{ GalleryEntry : showcases
  Project }o--o{ Product : features
  SeoMetadata }o--|| Product : may_target
  Lead }o--o| User : optional
```

---

## 4. Product model fields (target)

| Field | Notes |
|-------|-------|
| id, sku, slug | Identity |
| name, description | Localized later via Locale |
| material, dimensions, color | Spec sheet |
| categoryId | Taxonomy |
| collections | M2M via join + sortOrder |
| images | ProductImage → MediaAsset + role (hero/gallery) |
| seo | SeoMetadata or embedded |
| installationInfo | Text / structured |
| status, origin | Existing enums |
| pricing | Via Pricing context / variants |

---

## 5. New entities

### 5.1 Collection

- id, slug, title, subtitle, description, heroMediaId, sortOrder, publishedAt
- `CollectionProduct(collectionId, productId, sortOrder)`

### 5.2 CMS

- `CmsSection(key unique, title, status draft|published)`
- `CmsSectionRevision(sectionId, payload JSON, createdBy, createdAt)`
- `CmsSectionItem` optional for ordered children (or JSON array in payload)

**Homepage keys:** `hero`, `featured`, `collections_rail`, `inspiration`, `story`, `testimonials`, `social`, `closing_cta` (Phase 2).

Optional first-class tables vs JSON-in-section: `Testimonial`, `GalleryEntry`, `SocialPost`—prefer JSON in section for MVP speed; promote if querying needed.

### 5.3 Media

- `MediaFolder(id, name, parentId)`
- Extend `MediaAsset`: `folderId`, `alt`, `focalX`, `focalY`, `width`, `height`, `mime`, `cropMeta JSON`, `tags[]`

### 5.4 Wishlist

- `Wishlist(id, userId nullable, guestKey nullable, unique constraints)`
- `WishlistItem(wishlistId, productId, createdAt)` unique(wishlistId, productId)

### 5.5 Project

- `Project(id, slug, title, summary, body, heroMediaId, publishedAt)`
- `GalleryEntry(projectId, mediaId, caption, sortOrder)`
- Optional M2M `ProjectProduct`

### 5.6 SEO

- `SeoMetadata(id, entityType, entityId, title, description, ogMediaId, canonical, jsonLd JSON)`

### 5.7 CRM

- `Lead(id, type contact|consultation, name, phone, email, message, source, status, createdAt)`

### 5.8 Future

- `Store`, `Locale`, `AnalyticsEvent`—reserve `storeId` / `locale` nullable columns in content tables when migrating.

---

## 6. Search architecture

| Concern | Decision |
|---------|----------|
| Index | Start: Postgres full-text (Persian config as available) or trigram; later Elasticsearch/OpenSearch if scale |
| Documents | Product (name, sku, description, attributes), Collection, Project |
| Filters | category, collection, style, origin, price band, inStock |
| API | `GET /api/v1/search?q=&filters=&page=` |
| Ranking | Text relevance + boost published featured |
| Website | `/search` consumes same API; URL mirrors query |

---

## 7. Wishlist architecture

| Mode | Storage | Merge |
|------|---------|-------|
| Guest | `guestKey` cookie + server wishlist OR localStorage then hydrate | On OTP login, merge guest → user |
| User | `Wishlist` by userId | Authoritative API |
| Share (future) | Tokenized public snapshot | Read-only |

Endpoints: list, add, remove, merge, move-to-cart (creates cart lines).

---

## 8. API architecture

**Base:** REST `/api/v1` (existing NestJS)

### 8.1 Boundaries

| Boundary | Owns |
|----------|------|
| Identity | OTP, JWT, users, roles |
| Catalog | Products, categories, collections, brands |
| Commerce | Cart, checkout, orders, payments |
| CMS | Public compose + admin section CRUD |
| Media | Upload, folders, crop, focal, reuse |
| Admin | Aggregations, audits, settings |
| Search | Query facade over catalog/content |

### 8.2 Auth & RBAC (summary)

- OTP + JWT + refresh (existing)
- Permissions: `catalog.*`, `media.*`, `cms.*`, `orders.*`, `users.*`, `settings.*`, `analytics.read`, etc.
- Public: read published catalog/CMS; no actor-specific cache bleed (V07)

### 8.3 CMS endpoints (target)

| Method | Path | Actor |
|--------|------|-------|
| GET | `/cms/pages/home` | Public — composed published sections |
| GET | `/admin/cms/sections` | Admin |
| GET/PUT | `/admin/cms/sections/:key` | Admin |
| POST | `/admin/cms/sections/:key/publish` | Admin |
| POST | `/admin/cms/sections/:key/preview` | Admin |

### 8.4 Media endpoints (target)

| Method | Path | Notes |
|--------|------|-------|
| POST | `/admin/media/upload` | Multipart |
| GET | `/admin/media` | Folder filter |
| PATCH | `/admin/media/:id` | alt, focal, folder |
| POST | `/admin/media/:id/crop` | cropMeta + derivative |
| CRUD | `/admin/media/folders` | Tree |

### 8.5 Catalog additions

- Collections CRUD + reorder products
- Product gallery attach media IDs
- SEO upsert per entity

### 8.6 Leads

- `POST /leads` public (rate-limited)
- Admin list/detail/status

---

## 9. Permission matrix (excerpt)

| Permission | Admin | Manager | Editor | Content Manager |
|------------|-------|---------|--------|-----------------|
| products.write | ✓ | ✓ | ✓ | read |
| media.* | ✓ | ✓ | ✓ | ✓ |
| cms.* | ✓ | ✓ | limited | ✓ |
| orders.* | ✓ | ✓ | — | — |
| users.roles | ✓ | — | — | — |
| settings.* | ✓ | limited | — | — |
| analytics.read | ✓ | ✓ | ✓ | ✓ |

---

## 10. Migration phases (documentation order)

1. Extend MediaAsset + MediaFolder  
2. Collection + CollectionProduct  
3. CmsSection + Revision  
4. Wishlist models  
5. Project + GalleryEntry  
6. SeoMetadata  
7. Lead  
8. Optional search index objects / materialized views  
9. Future Store/Locale columns

---

## 11. Future-proofing

- **Mobile app:** same `/api/v1`; no website-only contracts for commerce
- **i18n:** locale on content revisions / translation tables later
- **Multi-store:** `storeId` scoping on catalog & CMS when needed

---

## 12. Definition of done

- [x] ERD specified
- [x] Endpoint catalog sketched
- [x] Permission matrix started
- [x] Search & wishlist architectures defined
- [x] Migration phases ordered

**Next:** [phase-5-admin-dashboard.md](./phase-5-admin-dashboard.md)

---

*End of Phase 4 · STOP checkpoint → auto-advance to Phase 5*
