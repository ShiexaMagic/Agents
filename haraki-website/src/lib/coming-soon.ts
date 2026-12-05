/**
 * "Coming soon" mode: while the theatre polishes the content, visitors see a holding page instead of
 * the site. People logged in to the admin (/admin) still see the full site, so they can check their work.
 *
 * ON by default. To open the site: Vercel → Settings → Environment Variables → COMING_SOON = false,
 * then redeploy (or change the default below).
 *
 * The holding page answers with HTTP 503 + Retry-After, which tells search engines the site is
 * temporarily unavailable (they keep it in the index and come back), rather than an empty page.
 */
export const comingSoonEnabled = () => (process.env.COMING_SOON ?? "true").toLowerCase() !== "false";

/** Payload's login cookie (cookiePrefix "payload"): its presence means an admin/editor is logged in. */
export const ADMIN_COOKIE = "payload-token";

/**
 * Private preview link: https://www.haraki.space/?preview=<key> shows the real site and remembers the
 * browser for 30 days (cookie). Override the key with the PREVIEW_KEY env var to revoke old links.
 */
export const PREVIEW_COOKIE = "haraki-preview";
export const previewKey = () => process.env.PREVIEW_KEY || "4cc9a56c8434";

const INSTAGRAM = "https://www.instagram.com/haraki___/";
const TICKETS = "https://biletebi.ge/haraki-theatre";
const EMAIL = "theatrecompanyharaki@gmail.com";
const MAP = "https://maps.app.goo.gl/E7fLRj4QSpqapVFE8";

export function comingSoonHtml() {
  return `<!doctype html>
<html lang="ka">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ჰარაკი (Haraki) — მალე · Coming soon</title>
<meta name="description" content="ჰარაკი — დამოუკიდებელი თეატრალური კომპანია თბილისში. ახალი ვებგვერდი მალე გაიხსნება. Haraki — independent theatre company in Tbilisi. New website coming soon.">
<meta name="theme-color" content="#0a0a0a">
<link rel="icon" href="/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;600&family=Oswald:wght@500;700&display=swap" rel="stylesheet">
<style>
  :root { --bg: #0a0a0a; --fg: #f5f4f0; --muted: #a3a3a3; --line: #2a2a2a; }
  * { box-sizing: border-box; }
  html, body { margin: 0; min-height: 100%; background: var(--bg); color: var(--fg); }
  body { font-family: "Noto Sans Georgian", system-ui, sans-serif; display: flex; min-height: 100dvh; align-items: center; justify-content: center; padding: 48px 16px; }
  main { width: 100%; max-width: 640px; text-align: center; }
  .logo { width: 180px; height: auto; display: block; margin: 0 auto 32px; filter: invert(1); mix-blend-mode: lighten; }
  .eyebrow { font-family: Oswald, sans-serif; letter-spacing: .25em; text-transform: uppercase; font-size: 13px; color: var(--muted); margin: 0 0 16px; }
  h1 { font-family: Oswald, "Noto Sans Georgian", sans-serif; font-weight: 700; font-size: clamp(40px, 9vw, 72px); line-height: 1.05; margin: 0 0 8px; }
  .en { font-family: Oswald, sans-serif; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); font-size: clamp(18px, 4vw, 24px); margin: 0 0 32px; }
  p.text { color: var(--muted); line-height: 1.7; margin: 0 auto 8px; max-width: 34em; }
  nav { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; margin: 40px 0 0; }
  a.btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 20px; border: 1px solid var(--fg); color: var(--fg); text-decoration: none; font-family: Oswald, sans-serif; letter-spacing: .08em; text-transform: uppercase; font-size: 14px; }
  a.btn.primary { background: var(--fg); color: var(--bg); }
  a.btn:hover, a.btn:focus-visible { background: var(--fg); color: var(--bg); outline: none; }
  footer { margin-top: 48px; padding-top: 24px; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; line-height: 1.8; }
  footer a { color: var(--fg); }
</style>
</head>
<body>
<main>
  <img class="logo" src="/logo.jpg" alt="Theatre Company Haraki">
  <p class="eyebrow">ჰარაკი · Haraki</p>
  <h1>საიტი მალე გაიხსნება</h1>
  <p class="en">Website coming soon</p>
  <p class="text">თეატრალური კომპანია ჰარაკის ახალი ვებგვერდი მზადდება. მანამდე რეპერტუარი და სიახლეები იხილეთ ჩვენს Instagram-ზე, ბილეთები კი — biletebi.ge-ზე.</p>
  <p class="text" lang="en">Theatre Company Haraki's new website is being prepared. Meanwhile, follow our repertoire and news on Instagram; tickets are on biletebi.ge.</p>
  <nav>
    <a class="btn primary" href="${TICKETS}">ბილეთები · Tickets</a>
    <a class="btn" href="${INSTAGRAM}">Instagram</a>
  </nav>
  <footer>
    <a href="${MAP}">ვასილ პეტრიაშვილის ქ. 1, ღვინის ქარხანა N1, თბილისი</a><br>
    <a href="mailto:${EMAIL}">${EMAIL}</a>
  </footer>
</main>
</body>
</html>`;
}
