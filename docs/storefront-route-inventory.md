# Zed Gift Shop — Storefront Reconstruction Inventory

Baseline: `main` branch, inspected 7 December 2026.
Working branch: `redesign/storefront-reconstruction`.

## Scope and protection rules

- Reconstruct the customer-facing storefront only.
- Preserve PostgreSQL/Prisma schema and records, Supabase integrations, API contracts, server actions, authentication, payment processing, storage references, and business rules.
- Admin routes and admin UI are out of scope for redesign. Keep them operational and visually unchanged.
- No database migrations, destructive data operations, seed execution against production, or payment simulation as part of frontend work.
- Use live product/category/collection/promotion/wrapping data and existing media references.

## Customer-facing route inventory

The repository contains 48 page files in the `(storefront)` route group.

| Area | Routes |
|---|---|
| Discovery and catalogue | `/` (currently redirects to `/shop`), `/shop`, `/search`, `/deals`, `/gifts`, `/gifts/[slug]`, `/product-category/[...slug]`, `/gifts-under-1000`, `/cards`, `/personalized` |
| Product and shopping tools | `/product/[slug]`, `/cart`, `/compare`, `/account/wishlist` |
| Collections and gift experiences | `/collections`, `/collections/[slug]`, `/gift-builder`, `/gift-finder`, `/gift-history`, `/wrap-a-gift` |
| Checkout and order journeys | `/checkout`, `/checkout/success`, `/track` |
| Customer identity and account | `/login`, `/register`, `/forgot-password`, `/reset-password`, `/account`, `/account/addresses`, `/account/designs`, `/account/orders`, `/account/orders/[orderId]`, `/account/reminders`, `/account/settings` |
| Trust, content and support | `/about`, `/contact`, `/faq`, `/reviews`, `/blog`, `/blog/[slug]`, `/wholesale` |
| Policies | `/policies/cancellation`, `/policies/cookies`, `/policies/delivery`, `/policies/payment`, `/policies/privacy`, `/policies/refunds`, `/policies/terms` |

Dynamic route parameters must remain compatible with existing slugs and identifiers. Query-string states (search, sort, filter, pagination, checkout/payment states) also need preservation.

## Admin route inventory — protected, not redesigned

29 page files currently exist under `/admin`:
`/admin`, `/admin/analytics`, `/admin/audit-logs`, `/admin/backups`, `/admin/blog`, `/admin/categories`, `/admin/collections`, `/admin/colors`, `/admin/coupons`, `/admin/customers`, `/admin/customers/[id]`, `/admin/deliveries`, `/admin/flash-sale`, `/admin/gift-wrap`, `/admin/inventory`, `/admin/notifications`, `/admin/orders`, `/admin/orders/[orderId]`, `/admin/products`, `/admin/products/[productId]`, `/admin/products/new`, `/admin/returns`, `/admin/reviews`, `/admin/search`, `/admin/security`, `/admin/settings`, `/admin/staff`, `/admin/testimonials`, `/admin/wholesale`.

## API and infrastructure boundaries observed

- Storefront route group uses a shared layout importing `storefront-experience.css`, Header, Footer, CartDrawer, WhatsAppFloat, analytics trackers/consent, and app-download popup.
- Root storefront page currently redirects to `/shop`; homepage design work must deliberately decide whether to replace this with a real homepage while retaining `/shop` as the catalogue.
- Existing API families include account/profile/addresses/reminders/returns; admin management; auth; cart/coupons/items/upsell; categories; delivery; gift builder; newsletter; orders/invoices/receipts/status/lookup; M-Pesa STK push/callback/query; Flutterwave; products; reviews; search/suggestions; stock alerts; storefront settings; wholesale; wishlist.
- Existing shared components include layout, product, shop/listing, cart, checkout, account, auth, gift-wrap, contact, review, wholesale, and admin component families.
- Prisma schema uses PostgreSQL. Keep the schema and migrations untouched during visual reconstruction.

## Initial implementation observations

- `src/app/(storefront)/layout.tsx` is the storefront shell and can be replaced/restructured without changing the admin layout.
- `src/app/(storefront)/page.tsx` currently redirects to `/shop`.
- `/shop` uses server-side data helpers and existing listing/category/review components.
- Header reads cart summary, authenticated user, announcement and contact/store settings.
- Footer reads store settings and links to existing information/policy routes.
- Current styling is split across `globals.css` and `storefront-experience.css`; a controlled storefront token/component system should be introduced without unintentionally changing admin styling.
- The package is Next.js 15 with React 19, Prisma 6, Tailwind CSS 4, Supabase integrations and existing production build scripts.

## Phase gates

1. Complete route/dependency and data-contract inspection.
2. Define the new storefront design system and responsive architecture.
3. Rebuild customer-facing page structures and reusable components.
4. Remove obsolete storefront styling only after references are verified.
5. Run typecheck, lint/build where available, then functional and responsive QA.
6. Deploy through the existing Vercel pipeline and verify the production deployment.

## Explicit exclusions

No redesign of admin screens. No database reset, schema change, destructive migration, real-record deletion, production seed run, credential changes, or weakening of security/payment verification.
