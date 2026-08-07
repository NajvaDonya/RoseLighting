# Phase 5 — Admin Dashboard

**Rose Lighting** · Documentation only · No implementation  
**Role:** Lead SaaS Product Designer  
**Depends on:** Phases 1–4  
**Status:** Complete · Auto-advance to Phase 6  
**Sources:** `AdminShell.tsx`, V08, V71, Phase 2 nav tree

---

## 1. Goals

Specify every admin module, page, and key UX pattern so operators can run catalog, media, CMS, commerce, and CRM without touching website layout.

**UI stack:** shadcn/ui · dense · utilitarian · Persian labels.

---

## 2. Current vs target nav

**Today:** محصولات · تأمین‌کنندگان · دسته‌ها · سفارش‌ها · کاربران · موجودی · تنظیمات

**Target:** Dashboard, Products, Categories, Collections, Orders, Customers/Leads, Inventory, Suppliers, Discounts, SEO, Media Library, Site Content, Projects, Users & Roles, Settings, Analytics, Notifications.

---

## 3. Module inventory

### 3.1 Dashboard

- **Pages:** `/` KPI overview  
- **UX:** Cards for orders today, revenue (period), low stock count, CMS drafts awaiting publish, open leads  
- **Charts:** Minimal sparkline / bar (admin-only)

### 3.2 Products

- **Pages:** list, create, edit  
- **Tabs/sections:** general, variants, media gallery, SEO, specs (material, dimensions, installation)  
- **UX:** Bulk CSV import (API exists), status filters, search by SKU/name  
- **Empty:** CTA create first product

### 3.3 Categories

- **Pages:** tree list, edit  
- **UX:** Nesting, SEO fields, slug lock rules

### 3.4 Collections

- **Pages:** list, edit  
- **UX:** Drag-order products, hero media picker, publish toggle  
- **Wireframe note:** Left meta form; right ordered product list with DnD handles

### 3.5 Orders

- **Pages:** list, detail  
- **UX:** Status timeline, payment/shipment panels, idempotent actions

### 3.6 Customers / Leads (CRM)

- **Pages:** customer list/detail; leads list/detail  
- **UX:** Inquiry history, consultation status (`new` → `contacted` → `qualified` → `closed`)  
- **Source:** Contact & Consultation forms (Phase 2)

### 3.7 Inventory

- **Pages:** warehouses, stock levels, movements  
- **UX:** Existing API surfaces; low-stock highlight

### 3.8 Suppliers

- **Pages:** CRUD list/edit  
- **UX:** Existing patterns

### 3.9 Discounts (future)

- **Pages:** rules, coupons  
- **UX:** Validity windows, stack policy, audit

### 3.10 SEO

- **Pages:** global defaults; per-entity editor embeds on Product/Collection/Project  
- **UX:** title/description counters, OG image via Media Library, JSON-LD preview stub

### 3.11 Media Library (critical)

- **Pages:** library grid, folder tree  
- **UX:**  
  - Upload dropzone (multi)  
  - Folder create/move  
  - Detail drawer: alt (required for publish), tags  
  - **Crop modal**  
  - **Focal-point editor** (crosshair; stores focalX/Y 0–1)  
  - Media picker modal reusable from Product/CMS/Project  
- **Empty:** Guided upload CTA

### 3.12 Site Content (CMS)

- **Pages:** section list by key; section editor  
- **UX:** Form fields per Phase 2 keys; **Preview** (read-only render or website preview link); **Publish** / save draft  
- **Hard rule:** No layout, spacing, or animation controls

### 3.13 Projects

- **Pages:** list, edit, gallery manager  
- **UX:** Ordered gallery via Media Library; optional linked products

### 3.14 Users & Roles

- **Pages:** users list; role matrix  
- **Roles:** Admin, Manager, Editor, Content Manager (Phase 4 matrix)  
- **UX:** Permission checkboxes; never implicit superuser for all operators (V01)

### 3.15 Settings

- **Pages:** store profile, contact, hours, feature flags  
- **UX:** Key-value via Setting model; validated forms

### 3.16 Analytics (stub)

- **Pages:** overview stub  
- **UX:** Event schema documentation in UI later; placeholders for sales, product views, conversion

### 3.17 Notifications (future)

- **Pages:** notification center  
- **UX:** Order/payment/inventory alerts

---

## 4. Cross-cutting UX

### 4.1 Table UX

- Column filters, debounced search, pagination  
- Bulk actions where safe (status, export)  
- Empty states with single primary action  
- Sticky header; row hover; accessible checkboxes

### 4.2 Form UX

- Inline validation (Persian messages)  
- Autosave drafts for CMS & long product forms (indicator: ذخیره شد)  
- Optimistic concurrency / version conflict toast when applicable  
- Destructive confirms

### 4.3 Charts

- Dashboard only; low ink; no decorative chart junk on other modules

---

## 5. Screen inventory (text wireframes)

**Media Library:**  
`[Folder tree | Grid of thumbnails]` → click → `[Drawer: preview, alt, focal button, crop, save]`

**Focal editor:**  
`[Image canvas + crosshair] [Reset] [Save focal]`

**CMS Hero section:**  
`[Headline] [Subcopy] [CTA label/href] [Media picker] [Preview] [Save draft] [Publish]`

**Collection edit:**  
`[Title/slug/hero] + [DnD product list] [Add product picker]`

---

## 6. Definition of done

- [x] All modules documented  
- [x] RBAC roles named  
- [x] Table/form UX specified  
- [x] Media Library & CMS called out as critical  

**Next:** [phase-6-frontend-architecture.md](./phase-6-frontend-architecture.md)

---

*End of Phase 5 · STOP checkpoint → auto-advance to Phase 6*
