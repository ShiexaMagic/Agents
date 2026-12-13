# MGI Production — design brief

## Direction: "Through the viewfinder"
The site is the screen of MGI's camera. Near-black canvas, one signal red, white type.
Every page is framed like a shot: corner brackets, a blinking REC light, a running timecode,
slate-style metadata in mono. The logo's aperture is the recurring motif (hero iris, loaders,
card marks, bullets). Big condensed capitals carry the brand voice from the Instagram banner
("IT'S TIME" in red, the rest in white condensed caps). There are no photos yet, so the
images *are* the design: each project gets a generated "frame" drawn in CSS by category,
seeded from its slug so no two cards look the same. When real posters or clips arrive they
drop into the same frame (`poster` / `video` on a project) and the HUD sits on top of them.

A single light-grey section (services) echoes the brand banner and breaks the dark rhythm.

## Colour tokens
| token | value | use |
|---|---|---|
| `--ink` | `#0a0a0a` | page background |
| `--ink-2` / `--ink-3` | `#121212` / `#1b1b1b` | raised surfaces, card art base |
| `--line` | `rgb(255 255 255 / .14)` | hairlines, frame rules |
| `--paper` | `#ececec` | light section (brand banner grey) |
| `--white` | `#f4f4f1` | primary text on dark |
| `--mute` | `#9a9a96` | secondary text on dark (7:1 on ink) |
| `--red` | `#e3201b` | brand red: fills, large type, REC (white on red 4.7:1) |
| `--red-text` | `#ff4a3d` | red for small text on dark (5.6:1) |

## Type
- Display Latin: **Anton** (condensed, heavy). Display Georgian: **Noto Sans Georgian**
  variable at `wdth 62.5–75`, weight 800–900, so Georgian headlines are as narrow and dense as Anton.
  Stack: `Anton, Noto Sans Georgian` — per-glyph fallback picks the right face per script.
  Georgian is never uppercased (no Mtavruli), and gets a taller line-height (1.12 vs 0.9).
- Body: **Inter Tight** (Latin) + **Noto Sans Georgian** (Georgian), 16–19px, 1.6.
- HUD / metadata: **JetBrains Mono** 11–13px, uppercase, tracked +0.08em.
- Scale (fluid, clamp): mega 14vw (≤220px) · h1 9vw (≤148px) · h2 5.5vw (≤88px) · h3 28–40px ·
  lead 19–24px · body 16–17px · meta 12px.

## Grid & spacing
12 columns, gutter `clamp(16px, 2vw, 28px)`, page margin `clamp(18px, 4vw, 64px)`, max 1680px.
Spacing on a 4px base; section rhythm `clamp(88px, 12vw, 180px)`.
Breakpoints: 640 / 900 / 1200. Designed at 390 and 1440.

## Key components
- **Header**: fixed, transparent with blur on scroll; logo, nav, language toggle (ქა/EN), REC pill.
  Mobile: full-screen menu with huge type, focus-trapped by structure, Esc to close.
- **Viewfinder**: corner brackets + HUD rows (REC, timecode, location, format) around the hero
  and the CTA.
- **Aperture**: six-blade iris SVG, reused in the logo, hero, and bullets.
- **Marquee**: red band, STREAMING • FILMING • BROADCASTING, and an outlined client marquee.
- **ProjectCard**: 4 art treatments — commercial (anamorphic flare + giant outlined client
  name), live (2×2 multicam wall with PGM tally), event (stage beams + haze), backstage
  (contact sheet with sprockets). Slate meta bar on top (index · category · date), title below.
  Hover: brackets close in, art zooms, PLAY chip. Optional `poster`/`video` replaces the art.
- **Slate** (project page): clapperboard-striped header with PROD / CLIENT / DATE / ROLL grid.
- **Reel frame**: Instagram iframes inside a 9:16 monitor frame with REEL 01/03 label.
- **End credits**: centred roll, role in mono, names in display.
- **Live wall** (home): 4 monitors, one PGM (red tally), describing live production.

## Motion
- Hero headline lines rise in on load (CSS, staggered); REC blinks; timecode ticks at 25fps.
- Aperture slowly rotates; film grain flickers (steps); marquee scrolls.
- Sections fade/rise with scroll-driven CSS animations (`animation-timeline: view()`)
  behind `@supports`, so no JS and nothing hidden when unsupported.
- `prefers-reduced-motion: reduce` turns all of it off (timecode freezes, marquee stops).

## Accessibility
Semantic landmarks, skip link, visible 2px red/white focus rings, aria-current on nav,
aria-pressed filters, decorative art `aria-hidden`, contrast ≥ 4.5:1 for text.
