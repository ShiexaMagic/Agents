# MGI Production website

Next.js site for MGI Production (@mgi.production), in Georgian (`/ka`, default) and English (`/en`).

Pages: Home, Work (17 projects, each with its Instagram reels embedded), About (history + team), Contact.

## Content source

All text comes from the Claude Doc "MGI (@mgi.production) – Instagram posts overview"
(https://claude.ai/artifact/C2UhuHu98BbiABtSEqux9i), made with Claude in Chrome the same way as for Haraki.
A copy is in `content/instagram-overview.md`. The site content lives in `src/lib/content.ts`.

## Run

```bash
npm install
npm run dev
```

## Open items
- No email or phone on the Instagram profile: contact goes to Instagram DM for now.
- No photos yet: each project shows a designed CSS "frame" by category (see DESIGN.md).
  To add media, put files in `public/media/` and set `poster` (still) and/or `video` (short muted loop)
  on the project in `src/lib/content.ts`; the card and project header switch to it automatically.
  `look` overrides the designed frame variant.

## Admin panel (`/admin`)

Paste a YouTube, Instagram or Facebook link (or any web page), press **Get info**, check the title, date, client and type, and press **Save to site**. The project appears on the site straight away. Projects can also be removed (built-in ones can be restored), and marked to show on the home page.

One-time setup in Vercel (project → Settings / Storage):
1. **Environment variable** `ADMIN_PASSWORD` = the password for /admin.
2. **Storage → Create → Upstash for Redis** (free plan), connect it to this project. It adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically.
3. Redeploy.

Locally (`npm run dev`) the password is `admin` and data is saved in `.data/`.
