# Theatre Company Haraki — website

Bilingual (Georgian / English) website for **Theatre Company Haraki** (ჰარაკი), Tbilisi:
repertoire, theatre school with enrollment form, about & team, gallery, contact, and an online
shop for books and posters with Bank of Georgia card payments.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Package manager: npm.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000  → redirects to /ka
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
npm test             # unit test for the Bank of Georgia signature check (Node ≥ 22.18)
```

Copy `.env.example` to `.env.local` to configure the site URL, email and payments. None of the
variables are needed to build or run the site.

## Where things live

| What | File |
| --- | --- |
| Repertoire & archive (dates, credits, ticket links) | `src/content/performances.ts` |
| Other events at the venue ("Also at Haraki") | `src/content/events.ts` |
| School courses | `src/content/courses.ts` |
| Founders, actors, guest directors, teachers | `src/content/team.ts` |
| Gallery photos & YouTube videos | `src/content/gallery.ts` |
| Shop products (books, posters) | `src/content/products.ts` |
| Shop settings: delivery fee, bank details, pickup text | `src/content/shop.ts` |
| Address, phone, email, hours, social links, map pin, ticket link | `src/content/site.ts` |
| Page headings, intros, SEO titles/descriptions | `src/content/pages.ts` |
| UI strings (menu, buttons, form labels, errors) | `src/i18n/dictionaries/ka.ts`, `en.ts` |
| Colors (theme tokens) | top of `src/app/globals.css` |
| Fonts | `src/fonts/` + `src/app/[lang]/layout.tsx` |
| Logo | `public/logo.svg` |
| Images | `public/images/**` |

Every text has a `ka` and an `en` version side by side — edit both. Items still marked
**PLACEHOLDER** (school courses, shop products, photos, phone number, opening hours) must be
replaced before launch; when done, set `showPlaceholderNotice: false` in `src/content/site.ts`
to remove the "preview version" bar. Georgian spellings of some names were transliterated from
Latin and are marked `// verify` in the content files.

### Performances
- `status: "repertoire"` or `"archive"`.
- Exact dates are optional. Without `dates` the site shows "In repertoire · dates on biletebi.ge"
  and the **Buy tickets** button opens the production's biletebi.ge page (`ticketUrl`).
  Add `dates: ["2027-01-15T19:00:00+04:00"]` to list exact upcoming dates; past dates are hidden
  automatically (pages re-render hourly).
- Leave out any field you don't know (duration, price, age rating…) — nothing is shown for it.

### Photos
Put real files (JPG/WebP/PNG) in `public/images/...` and update the `src` paths and the
`width`/`height` in the content files. They are optimized automatically by `next/image`.
The current monochrome placeholders can be regenerated with `npm run placeholders`.

### Logo & icons
`public/logo.svg` is the official brush-stroke mark (single path, transparent background). It is
used through a CSS mask so it always takes the current text color. The favicon/app icons
(`src/app/icon.png`, `src/app/apple-icon.png`) and the social sharing image (`public/og-image.png`)
are generated from it with `npm run brand-assets` (needs Playwright: `npm i -D playwright && npx playwright install chromium`).

### Colors
The brand is strictly monochrome. All colors are CSS variables at the top of
`src/app/globals.css` (`--ink`, `--paper`, … and the semantic `--bg`, `--fg`, `--muted`, `--line`,
`--accent`). Sections wrapped in `.theme-paper` use the inverted (white) palette.

### Fonts
| Role | Font | Source / author | License |
| --- | --- | --- | --- |
| Headings | **LGV Anastasia 2025 Geo** Bold | typeface.ge — Lasha Giorgadze | Free for personal and commercial use (per typeface.ge) |
| Latin headings (fallback) | **Oswald** 500–700 | Google Fonts | SIL OFL |
| Short text: nav, buttons, labels, badges, meta lines (`font-accent`) | **Dachi The Lynx** Regular | typeface.ge — Mariam Chachanidze | Free for personal and commercial use (per typeface.ge) |
| Reading text: paragraphs, descriptions, inputs (default) | **Noto Sans Georgian** 400–600 | Google Fonts | SIL OFL |

The custom faces have a single weight each; `font-synthesis: none` prevents fake bold.
LGV Anastasia is limited (via `unicode-range`) to Georgian, digits and ₾ so Latin text uses Oswald.

## Forms (enrollment, contact) and order emails

Forms validate in the browser and again on the server (`src/lib/validation.ts`, server actions in
`src/lib/actions.ts`). Submissions and shop orders are currently **only logged on the server**.

**TODO — wire email:** implement `sendNotification()` in `src/lib/notify.ts`. The file contains a
ready-to-paste Resend example: `npm install resend`, then set `RESEND_API_KEY`,
`CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (a sender on a domain verified in Resend).

## Shop

- Cart is stored in the visitor's browser (`localStorage`); only product ids and quantities are kept.
- `POST /api/orders` re-validates the customer data and **recomputes all prices from
  `src/content/products.ts`** — prices sent by the browser are ignored. Stock is checked against
  the `stock` field (stock is not decremented automatically — update it by hand or connect an
  inventory/database later).
- Payment methods: pay on pickup/to the courier, bank transfer (details in `src/content/shop.ts`),
  and Bank of Georgia card payment (only offered when configured). The abstraction lives in
  `src/lib/payments/index.ts`; adding another gateway (e.g. TBC Pay) means adding a method there.

### Orders storage — important for production
`src/lib/orders.ts` defines a small `OrderStore` interface. The bundled implementation writes a
JSON file (`.data/orders.json`), which is fine locally but **does not work on Vercel** (read-only,
non-shared filesystem). Before taking real orders, implement `OrderStore` with a database
(Vercel Postgres/Neon, Supabase or Upstash Redis) and return it from `getOrderStore()`.

### Bank of Georgia card payments
Implemented against the BOG Payments API (iPay is deprecated) in `src/lib/payments/bog.ts`:
OAuth2 client-credentials token → create order (`/payments/v1/ecommerce/orders`) → redirect the
customer to BOG → BOG calls `POST /api/payments/bog/callback` (signature verified with
SHA256withRSA over the raw body before anything is parsed) → the success page also double-checks
the status via `/payments/v1/receipt/{id}`, so the browser redirect alone is never trusted.

To go live:
1. Open a business account with Bank of Georgia and apply for **online payments (e-commerce)**.
2. Get the **client id / secret** from the BOG Business Manager and BOG's **callback public key**
   from the API documentation (https://api.bog.ge/docs/en/payments/).
3. Register the callback URL `https://<your-domain>/api/payments/bog/callback` — it must be
   **HTTPS** and publicly reachable.
4. Set `BOG_CLIENT_ID`, `BOG_CLIENT_SECRET`, `BOG_CALLBACK_PUBLIC_KEY` and `SITE_URL` in Vercel.
   The card option appears at checkout automatically.
5. Test with BOG's test credentials/cards first (use `BOG_TOKEN_URL` / `BOG_API_BASE` overrides if
   BOG gives you separate test endpoints).

> TODO: the request/response field names follow the BOG docs as provided in the brief; the docs
> site was not reachable from the build environment — confirm them against the live documentation
> before launch (marked `TODO(bog)` in the code). `npm test` verifies the signature check with a
> locally generated RSA key pair.

## SEO

Per-page titles/descriptions in both languages, canonical + `hreflang` alternates (`ka`, `en`,
`x-default`), Open Graph/Twitter cards, `sitemap.xml`, `robots.txt`, and schema.org data for
performances (when dates exist) and products. Set `SITE_URL` to the real domain.

## Deployment (Vercel recommended)

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js; root
   directory `haraki-website` if it lives in a monorepo).
2. Add the environment variables from `.env.example`.
3. Connect the domain and set `SITE_URL`/`NEXT_PUBLIC_SITE_URL` to it.
4. Before enabling the shop for real orders, replace the JSON order store with a database (see above).

## Architecture notes

- Locale routing: every page lives under `src/app/[lang]/`; `src/proxy.ts` redirects URLs
  without a locale (including `/`) to `/ka/...`.
- Pages are statically generated; date-driven pages re-render hourly (ISR). Checkout and order
  result pages are rendered per request. Next.js Cache Components is intentionally not enabled.
- Animations respect `prefers-reduced-motion`. Menu, lightbox and forms are keyboard accessible.
