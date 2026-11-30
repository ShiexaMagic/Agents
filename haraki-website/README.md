# Theatre Company Haraki — website

Bilingual (Georgian / English) website for **Theatre Company Haraki** (ჰარაკი), Tbilisi:
repertoire, theatre school with enrollment form, about & team, gallery, contact, and an online
shop for books and posters with Bank of Georgia card payments — with an easy **Georgian admin
panel** (Payload CMS) where the theatre edits everything itself.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · **Payload CMS 3.94** (inside the same
app, admin at `/admin`) · PostgreSQL · Vercel Blob for photos in production. Package manager: npm.

> The theatre's step-by-step guide for the admin panel is in **[OWNERS-GUIDE.md](./OWNERS-GUIDE.md)**
> (Georgian, with English below).

## Run it locally

```bash
npm install
cp .env.example .env.local        # set DATABASE_URI, PAYLOAD_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run migrate                   # create the database tables (committed migrations)
npm run seed                      # import the current content + create the first admin
npm run dev                       # http://localhost:3000  → /ka ;  admin: http://localhost:3000/admin
```

You need a PostgreSQL database. Locally e.g. `sudo apt install postgresql` (or Docker:
`docker run -e POSTGRES_PASSWORD=haraki -p 5432:5432 postgres:16`), then create a database and put
its URL in `DATABASE_URI`.

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js development server / production build / serve the build |
| `npm run lint` · `npm test` | ESLint · unit test of the Bank of Georgia signature check |
| `npm run migrate` | apply pending database migrations (`src/migrations`) |
| `npm run migrate:create <name>` | create a new migration after changing collections/fields |
| `npm run seed` | import/refresh the site content (upgrade-safe, see “Content import”) |
| `npm run create-admin` | create an admin user from `ADMIN_EMAIL` / `ADMIN_PASSWORD` |
| `npm run generate:types` / `generate:importmap` | regenerate `src/payload-types.ts` / the admin import map |
| `npm run build` | migrations → content import (creates the first admin, adds/refreshes imported content) → `next build`. Vercel uses this by default. `npm run ci` is an alias; `npm run build:next` builds without touching the database |

**The production build reads content from the database**, so `DATABASE_URI` must be reachable
during `npm run build` (on Vercel the same env vars are available at build time).

## Where things live

Content is edited in the admin, not in code:

| What | Admin section | Code |
| --- | --- | --- |
| Performances (repertoire/archive, dates, credits, tickets) | საიტის კონტენტი → სპექტაკლები | `src/payload/collections/Performances.ts` |
| Other events strip, team, courses, gallery photos/videos, images | საიტის კონტენტი | `src/payload/collections/*` |
| Home, About and School page texts | საიტის კონტენტი → … გვერდი | `src/payload/globals/Pages.ts` |
| Products / Orders | მაღაზია | `Products.ts`, `Orders.ts` |
| Enrollment requests, contact messages | შემოსული განაცხადები | `Inbox.ts` |
| Contact, hours, socials, map, tickets link, notice bar, delivery fee, bank details | პარამეტრები → საიტის პარამეტრები | `globals/SiteSettings.ts` |
| Site name, SEO, other page titles/intros, share image | პარამეტრები → SEO | `globals/Pages.ts` (`Seo`) |
| Admin users (admin / editor) | პარამეტრები → მომხმარებლები | `collections/Users.ts` |

Code-only parts: UI strings (menu, buttons, form errors) in `src/i18n/dictionaries/{ka,en}.ts`,
colors in `src/app/globals.css`, fonts in `src/fonts/`, logo in `public/logo.svg`.

- **Data access for the website:** `src/lib/cms.ts` (Payload Local API, no HTTP round-trip). Every
  text is fetched in both languages; English falls back to Georgian when empty.
- **Instant updates:** every content collection/global has `afterChange`/`afterDelete` hooks
  (`src/payload/shared.ts → revalidateSite`) that revalidate all pages in both languages plus the
  sitemap, so edits appear on the next page load without a rebuild. New performances/products get
  their pages on demand.
- **Imported content:** `src/seed/data/` holds the content imported into the database — facts
  from the theatre's Instagram (`instagram-overview.md`: repertoire with all dates and credits,
  events, school, team, shop, about texts) plus placeholders (photos, phone, hours, shop delivery
  settings). Placeholder images live in `src/seed/images/` (`npm run placeholders` regenerates them).

### Content import (`npm run seed`, runs on every deploy)

The importer is **upgrade-safe**, so it can run on every build against the live database:

- every imported item carries a hidden `seed` marker (key + hash of the imported content + hash of
  the document right after importing + `humanEdited`, set by a field hook whenever a **logged-in
  user** saves the document — admin or API; the importer itself never sets it);
- missing items are created; an item **deleted** in the admin is remembered (hidden global
  `seed-state`) and not re-created;
- an imported item is **refreshed** when `src/seed/data` changes, but **only if nobody edited it in
  the admin** (`humanEdited` not set) — otherwise it is kept. Documents imported before this flag
  existed count as unedited;
- items created by people (no marker) are never touched; globals follow the same rules;
- the first admin user (`ADMIN_EMAIL` / `ADMIN_PASSWORD`, min. 10 characters) is created first;
- one failing item or image never stops the rest: look for `[seed] ERROR …` lines and the
  `[seed] summary …` line in the build log. The build does not fail because of content errors.
- if image storage is unavailable (on Vercel without a valid `BLOB_READ_WRITE_TOKEN`), documents are
  imported **without images** and marked incomplete; the next deploy with working storage adds them.
  A token that has the right format but is rejected/unreachable is detected by a quick check at the
  start of the import (and uploads stop after 3 failures in a row), so it cannot stall the build.
- every run checks that the files of the importer's images really exist in storage (Vercel Blob:
  HEAD of the original and each size; locally `./media`). Missing files are uploaded again into the
  **same** media document (id and references stay) — `[seed] media: re-uploaded N missing file(s)`.
  Images uploaded by people are only reported (`WARNING media …`), never changed.
- the database schema is the same with or without the token (the storage plugin always adds its hidden
  `prefix`/`_objectKey` media columns — `alwaysInsertFields`), so the committed migrations fit both.

> Shop stock for the imported products starts at **10** — the theatre must set the real stock in
> the admin (მაღაზია → პროდუქტები).
- **Admin UI:** Georgian is the default admin language (custom translation in
  `src/payload/i18n/ka.ts`; rare developer-only strings fall back to English). Branding, the
  quick-actions dashboard and the "N new" banners are in `src/payload/components/` and
  `src/app/(payload)/custom.css`. Payload's REST API is served at `/cms-api` (our own `/api/orders`
  and `/api/payments` routes stay separate).
- **Roles:** *admin* — everything; *editor* — all content and inbox, cannot manage users or delete
  orders/requests. Order prices and items can never be edited (field-level access).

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

## Forms, inbox and email

Forms validate in the browser and again on the server (`src/lib/validation.ts`, server actions in
`src/lib/actions.ts`). Enrollment requests and contact messages are saved in the admin
(შემოსული განაცხადები) with a "handled" checkbox; orders in მაღაზია → შეკვეთები.

**Email notifications** are optional: set `RESEND_API_KEY` (plus `EMAIL_FROM_ADDRESS` on a domain
verified in Resend) and the theatre gets an email for each new order, enrollment and message —
sent to *Site settings → Notification email*. Without the key nothing is emailed and nothing fails
(`src/lib/notify.ts`). The same adapter also powers admin "forgot password" emails.

## Shop

- Cart lives in the visitor's browser (`localStorage`); only product slugs and quantities are kept.
- `POST /api/orders` re-validates everything, **recomputes prices from the Products collection**
  (browser prices are ignored), checks stock and creates the Order through the Local API
  (the public CMS API cannot create or read orders).
- **Stock policy:** cash / bank-transfer orders reserve stock immediately; card orders take stock
  when the bank confirms payment (callback or receipt check, guarded so it happens once);
  setting an order to *Cancelled* in the admin puts the items back.
- Payment methods: pay on pickup/to the courier, bank transfer (details in Site settings → Shop),
  and Bank of Georgia card payment (only offered when configured). Abstraction:
  `src/lib/payments/index.ts`; adding e.g. TBC Pay means adding a method there.
- Order workflow in the admin: *New → Paid → Ready for pickup / Shipped → Completed* (or
  *Cancelled*), plus a separate payment status.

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

## Deployment (Vercel + Neon Postgres + Vercel Blob)

1. **Database:** create a Postgres database (Neon via Vercel Marketplace, Supabase or Vercel
   Postgres). Copy the pooled connection string → `DATABASE_URI`.
2. **Photos:** in Vercel → Storage, create a **Blob** store and connect it to the project. Payload's
   Blob adapter needs the classic read/write token: check that the project has
   `BLOB_READ_WRITE_TOKEN` = `vercel_blob_rw_…` (Storage → Blob store → `.env.local` tab / Settings).
   If the store only exposes `BLOB_STORE_ID`/OIDC variables, copy its read/write token into
   `BLOB_READ_WRITE_TOKEN` manually. Without it, images are skipped by the importer and uploads in
   the admin would land on the (non-persistent) serverless disk.
3. **Import the repo in Vercel** (framework: Next.js; root directory `haraki-website` if it is in a
   monorepo). The default build command (`npm run build`) runs migrations and the seed, then builds — no override needed.
4. **Environment variables** (Production + Preview): `DATABASE_URI` (not needed if the Neon integration is connected in Vercel Storage — its `DATABASE_URL` is used automatically), `PAYLOAD_SECRET`
   (`openssl rand -hex 32`), `SITE_URL` and `NEXT_PUBLIC_SITE_URL` (`https://your-domain`),
   `BLOB_READ_WRITE_TOKEN`; optional `RESEND_API_KEY`, `EMAIL_FROM_ADDRESS`, BOG variables.
5. **Deploy.** The build runs the migrations and the content import against the live database and
   creates the first admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (set both in Vercel; the password
   needs at least 10 characters). Check the build log for `[admin] …` and `[seed] summary …`.
6. Log in at `https://your-domain/admin`, change the admin password, add the theatre's users
   (პარამეტრები → მომხმარებლები), replace PLACEHOLDER content and turn off the notice bar.
7. Connect the domain; set up BOG payments (above) when the merchant account is ready.

Schema changes: edit the collection config → `npm run migrate:create <name>` → commit the new file
in `src/migrations/` → the next deploy applies it (`npm run build`). The database is never "pushed"
automatically (`push: false`).

## Architecture notes

- Locale routing: public pages live under `src/app/[lang]/`; `src/proxy.ts` redirects URLs
  without a locale (including `/`) to `/ka/...` and skips `/admin`, `/cms-api` and `/api`.
- Payload runs in the `(payload)` route group with its own root layout.
- Pages are statically generated and revalidated on content changes (plus hourly, so past show
  dates drop off). Checkout and order result pages render per request.
- Animations respect `prefers-reduced-motion`. Menu, lightbox and forms are keyboard accessible.
