# Critical E2E smoke checklist

Run with `pnpm dev` (website `:3000`, admin `:3001`, API `:4000`). OTP: `+989121111111` / `123456`.

| Flow | How to verify | Status |
|------|----------------|--------|
| Browse collection | `/collections` + `/categories/chandelier` | Working (API + mock fallback) |
| Open product | `/products/{slug}` | Working |
| Search product | `/search?q=…` → API `/search` | Working |
| Add wishlist | PDP «علاقه‌مندی‌ها» → `/wishlist` | Working (guest + user) |
| Add cart | PDP «افزودن به سبد» with real `variantId` | Working |
| Checkout | `/cart` → login → `/checkout` → sandbox pay | Working (pre-existing) |
| Admin login | `/login` OTP | Working |
| Create/edit product | Admin `/products` create + ویرایش | Working (`PATCH`) |
| Upload media | Admin `/media` upload + focal/alt | Working |
| Manage inquiry | Website `/contact` → Admin `/leads` | Working |
| CMS hero | Admin `/cms` publish `hero` → homepage | Working (fallback defaults if empty) |

API smoke (PowerShell) already validated: search, leads create, wishlist add/get, admin media list, admin leads list, `GET /cms/pages/home`.
