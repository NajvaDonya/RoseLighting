# Phase 2 — Information Architecture

**Rose Lighting** · Documentation only · No implementation  
**Role:** Lead UX Architect  
**Depends on:** [Phase 1](./phase-1-product-strategy.md)  
**Status:** Complete · Auto-advance to Phase 3

---

## 1. Goals

Define every public URL, navigation pattern, taxonomy, commerce flow, CMS section key, and admin module tree—so Product, Design, and Engineering share one map before any build beyond the current showroom shell.

---

## 2. Public sitemap

```mermaid
flowchart TD
  home["/"] --> collections["/collections"]
  home --> categories["/categories/:slug"]
  home --> products["/products/:slug"]
  home --> search["/search"]
  home --> wishlist["/wishlist"]
  home --> projects["/projects"]
  home --> projectDetail["/projects/:slug"]
  home --> about["/about"]
  home --> contact["/contact"]
  home --> consultation["/consultation"]
  home --> inspiration["/inspiration"]
  home --> cart["/cart"]
  cart --> checkout["/checkout"]
  checkout --> confirm["/orders/:id"]
  home --> account["/account"]
  account --> orderDetail["/orders/:id"]
  orderDetail --> invoice["/orders/:id/invoice"]
  home --> legalPrivacy["/legal/privacy"]
  home --> legalTerms["/legal/terms"]
  home --> notFound["404"]
```

### 2.1 URL inventory

| URL | Purpose | Status |
|-----|---------|--------|
| `/` | Showroom homepage | Built |
| `/collections` | Curated collections index + filters | Built |
| `/collections/[slug]` | Single collection editorial + product grid | Planned (may use query today) |
| `/categories/[slug]` | Taxonomy listing | Built |
| `/products/[slug]` | PDP flagship | Built (enrich in R6) |
| `/search` | Site search + facets | **Missing** |
| `/wishlist` | Saved products | **Missing** |
| `/cart` | Cart | Built |
| `/checkout` | Shipping → payment | Built (polish R6) |
| `/account` | Profile, orders entry | Built |
| `/orders/[id]` | Order tracking | Built |
| `/orders/[id]/invoice` | Invoice | Built |
| `/about` | Brand story | **Missing** |
| `/projects` | Portfolio index | **Missing** |
| `/projects/[slug]` | Project case study | **Missing** |
| `/contact` | Contact form | **Missing** |
| `/consultation` | Consultation CTA destination | **Missing** |
| `/inspiration` | Optional dedicated inspiration index | Optional (home section exists) |
| `/legal/privacy`, `/legal/terms` | Legal | **Missing** |
| `not-found` | Soft 404 | Built |

---

## 3. Navigation

### 3.1 Primary (website)

Suggested order (Persian labels):

1. مجموعه‌ها → `/collections`
2. محصولات / دسته‌ها → category entry or mega
3. پروژه‌ها → `/projects`
4. درباره ما → `/about`
5. تماس / مشاوره → `/contact` or `/consultation`

Utility: Search, Wishlist, Account, Cart.

### 3.2 Sticky transform

- Top of page: transparent / large wordmark, minimal chrome
- Scrolled: condensed bar, higher contrast, gold hairline optional
- Behavior already partially implemented in `SiteHeader`—document as IA requirement for all new pages

### 3.3 Mobile drawer

- Full-height drawer, typographic list, no dense icon grid
- Nested: Collections, Categories, Projects
- Footer of drawer: phone, Instagram, consultation CTA

### 3.4 Mega menu (optional, philosophy-aligned)

- **Not** a Visual Comfort clone: one editorial row of featured collections + one project highlight + text links
- Trigger: Collections and/or Projects on desktop only
- Escape hatch: «مشاهده همه»

### 3.5 Footer

| Column | Content |
|--------|---------|
| Brand | Short story + showroom address hours |
| Explore | Collections, Projects, About |
| Support | Contact, Consultation, Shipping/Returns (legal) |
| Social | Instagram + newsletter placeholder |

---

## 4. Taxonomy

| Concept | Definition | Example |
|---------|------------|---------|
| **Category** | Stable product taxonomy | لوستر، دیوارکوب |
| **Collection** | Curated marketing set (M2M products, ordered) | «شب‌های تهران» |
| **Style / Tag** | Facet attributes | مدرن، برنجی |
| **Origin** | Facet (existing mock) | | 
| **Project** | Interior case study linking products optionally | هتل X |

**Rule:** Collections ≠ Categories. Listing UX may filter by either, but IA and admin remain separate.

---

## 5. Product discovery

```mermaid
flowchart LR
  entry[Home_or_Nav] --> browse[Collections_or_Categories]
  entry --> search[Search]
  browse --> filters[URL_Filters]
  search --> filters
  filters --> pdp[PDP]
  pdp --> wish[Wishlist]
  pdp --> cart[Cart]
  pdp --> consult[Consultation]
```

- Listing: grid with `ProductCard`, editorial featured row optional
- Filters: style, origin, collection, price band—**URL-encoded** (V07)
- Featured / rails: homepage GSAP rail + FeaturedShowcase
- Empty states: calm copy + reset filters CTA

---

## 6. Search flow

1. Focus search (header / `/search`)
2. Type query (Persian tokenization later)
3. Results page with facets (category, collection, style, price)
4. Sort: relevance | newest | price
5. Click → PDP
6. Zero results: inspiration links + contact

---

## 7. Wishlist flow

```mermaid
flowchart LR
  pdp[PDP] --> save[Save]
  listing[Listing] --> save
  save --> guest[Guest_local]
  save --> user[User_API]
  guest --> merge[Merge_on_login]
  user --> list["/wishlist"]
  list --> cart[Move_to_cart]
  list --> share[Share_future]
```

- Guest: localStorage + sync merge on OTP login
- Registered: server `Wishlist` / `WishlistItem`
- Share: future tokenized list URL

---

## 8. Checkout flow

```mermaid
flowchart LR
  cart[Cart] --> ship[Shipping]
  ship --> pay[Payment]
  pay --> conf[Confirmation]
  conf --> track[Order_detail]
```

- Anonymous browse → cart with guest key
- Auth at checkout or account (OTP)
- Refresh price/availability before pay (V07)
- Confirmation → `/orders/:id`

---

## 9. User flows (summary)

| Flow | Steps |
|------|-------|
| Anonymous browse | Land → collection/category → PDP → cart |
| Registered | OTP login → account → wishlist/orders |
| Checkout | Cart → address → payment → confirmation |
| Order tracking | Account or email link → order detail / invoice |
| Inquiry | Contact or Consultation → Lead created → CRM |

---

## 10. CMS admin nav — Site Content section keys

Structured sections (homepage composition mirrors current `page.tsx`):

| Key | Website component | Editor fields (conceptual) |
|-----|-------------------|----------------------------|
| `hero` | HeroSection | headline, subcopy, CTA, mediaId, focal |
| `featured` | FeaturedShowcase | title, productIds[], media |
| `collections_rail` | CollectionSection | collectionIds[], heading |
| `inspiration` | InspirationGallery | gallery entry IDs |
| `story` | StorySection | body, mediaId |
| `testimonials` | Testimonials | testimonial IDs |
| `social` | InstagramGrid | social post IDs / embeds |
| `closing_cta` | ClosingCta | title, CTAs |

**Rule:** Editors change **content**, never layout, spacing, or animation.

---

## 11. Admin navigation tree

```
Dashboard
Products
Categories
Collections
Orders
Customers / Leads
Inventory
Suppliers
Discounts          (future)
SEO
Media Library      (critical)
Site Content       (CMS)
Projects
Users & Roles
Settings
Analytics          (stub)
Notifications      (future)
```

Current nav (7 items): Products, Suppliers, Categories, Orders, Users, Inventory, Settings — expand per Phase 5.

---

## 12. Screen, modal, and interaction inventory

### Website

| Surface | Type | Notes |
|---------|------|-------|
| Home sections | Screens | Built |
| Collections listing | Screen | Filters drawer/sheet on mobile |
| Filter sheet | Sheet | Mobile facets |
| Category listing | Screen | |
| PDP | Screen | Gallery zoom / lightbox |
| Image zoom | Modal | Pinch/desktop |
| Add to cart confirmation | Toast / mini | Soft, not aggressive |
| Search | Screen | |
| Wishlist | Screen | |
| Cart | Screen | Line edit qty |
| Checkout steps | Screens | |
| OTP login | Modal / page | |
| Account | Screen | |
| Order detail / invoice | Screens | |
| About / Projects / Contact / Consultation | Screens | Planned |
| 404 | Screen | Soft |

### Admin

| Surface | Type | Notes |
|---------|------|-------|
| Module list tables | Screens | Filters, bulk |
| Product create/edit | Screens | Tabs: general, variants, media, SEO, specs |
| Media Library | Screen | Grid + folders |
| Upload dropzone | Panel | |
| Crop tool | Modal | |
| Focal-point editor | Modal / canvas | Crosshair on image |
| Media picker | Modal | Reuse by ID |
| CMS section form | Screen | Per key; preview |
| Collection product order | DnD list | |
| Role permission matrix | Screen | |
| Confirm delete | Dialog | |

---

## 13. IA recommendations

1. Ship `/projects` as portfolio index (brand proof).
2. Use `/consultation` as primary CTA destination from ClosingCta / Hero secondary.
3. Keep Collections (curated) separate from Categories (taxonomy) in URL and admin.
4. Prefer `/collections/[slug]` for deep editorial collection pages.
5. Legal pages in footer before production.

---

## 14. Definition of done

- [x] Complete sitemap
- [x] User flows documented
- [x] Navigation specified
- [x] Screens/modals inventoried
- [x] Mermaid diagrams included

**Next:** [phase-3-design-system.md](./phase-3-design-system.md)

---

*End of Phase 2 · STOP checkpoint → auto-advance to Phase 3*
