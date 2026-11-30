// Generates the monochrome placeholder images used by the seed script (src/seed/images). Run: npm run placeholders
// Real photos are uploaded in the admin (Images); these placeholders only fill a fresh database.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "src", "seed", "images");

function rng(seed) {
  let s = 0;
  for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** A rough "ink brush" stroke: several overlapping jittered strokes. */
function brush(r, w, h, color, opacity = 1) {
  const x0 = r() * w * 0.4, y0 = h * (0.15 + r() * 0.7);
  const x3 = w * (0.6 + r() * 0.4), y3 = h * (0.15 + r() * 0.7);
  const c1 = [w * r(), h * r()], c2 = [w * r(), h * r()];
  const base = Math.min(w, h) * (0.05 + r() * 0.07);
  let out = "";
  for (let i = 0; i < 4; i++) {
    const j = () => (r() - 0.5) * base * 0.6;
    out += `<path d="M${x0 + j()},${y0 + j()} C${c1[0] + j()},${c1[1] + j()} ${c2[0] + j()},${c2[1] + j()} ${x3 + j()},${y3 + j()}" fill="none" stroke="${color}" stroke-width="${(base * (0.55 + r() * 0.5)).toFixed(1)}" stroke-linecap="round" opacity="${(opacity * (0.55 + r() * 0.45)).toFixed(2)}"/>`;
  }
  return out;
}

function frame({ w, h, seed, dark = true, title, sub, strokes = 3, extra = "" }) {
  const r = rng(seed);
  const bg = dark ? ["#1c1c1c", "#050505"] : ["#f4f3ef", "#d9d6cf"];
  const ink = dark ? "#f2f2f2" : "#0d0d0d";
  const fg = dark ? "#ffffff" : "#0a0a0a";
  const muted = dark ? "#9a9a9a" : "#555555";
  let strokesSvg = "";
  for (let i = 0; i < strokes; i++) strokesSvg += brush(r, w, h, ink, i === 0 ? 0.9 : 0.35);
  const fs = Math.round(Math.min(w, h) * 0.085);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs><radialGradient id="g" cx="${(30 + r() * 40).toFixed(0)}%" cy="${(25 + r() * 30).toFixed(0)}%" r="85%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/>
${strokesSvg}
${extra}
<g font-family="Helvetica, Arial, sans-serif" fill="${fg}">
${title ? `<text x="${Math.round(w * 0.06)}" y="${Math.round(h - h * 0.08 - fs * 0.9)}" font-size="${fs}" font-weight="700">${esc(title)}</text>` : ""}
<text x="${Math.round(w * 0.06)}" y="${Math.round(h - h * 0.08)}" font-size="${Math.round(fs * 0.36)}" letter-spacing="4" fill="${muted}">${esc(sub ?? "PLACEHOLDER IMAGE")}</text>
</g>
</svg>`;
}

function write(rel, svg) {
  const file = path.join(root, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, svg);
}

// Performances
for (const [slug, title] of [
  ["chat", "CHAT"],
  ["pathetic-monologues", "Monologues"],
  ["jocasta-raw-material", "Jocasta"],
  ["persephone", "Persephone"],
  ["berserkers-harlequins-testament", "Harlequin"],
  ["berserkers-philoctetes", "Philoctetes"],
  ["berserkers-mission-remembering-a-myth", "Mission"],
  ["hamlet", "Hamlet"],
  ["ha", "HA"],
  ["berserkers-i-mission", "Berserkers I"],
  ["berserkers-at-home", "At Home"],
  ["quartet", "Quartet"],
  ["life-x3", "Life x3"],
  ["three-sisters", "Three Sisters"],
  ["the-tenant", "The Tenant"],
  ["brunteti-the-return", "Brunteti"],
]) write(`performances/${slug}.svg`, frame({ w: 1200, h: 800, seed: slug, title, sub: "PLACEHOLDER IMAGE", strokes: 4 }));

// Gallery
const portraitGallery = new Set([2, 5, 9]);
for (let i = 1; i <= 9; i++) {
  const [w, h] = portraitGallery.has(i) ? [800, 1000] : [1200, 800];
  write(`gallery/photo-${i}.svg`, frame({ w, h, seed: `gallery-${i}`, dark: i % 4 !== 0, strokes: 5, sub: `PLACEHOLDER · PHOTO ${i}` }));
}
for (let i = 1; i <= 2; i++) write(`gallery/video-${i}.svg`, frame({ w: 1280, h: 720, seed: `video-${i}`, strokes: 3, sub: `PLACEHOLDER · VIDEO ${i}` }));

// Shop — books (light covers) and posters (dark)
for (const [file, title, dark] of [
  ["book-1", "De:nostalgia", false],
  ["book-2", "BOOK", false],
  ["book-3", "THREE SISTERS", false],
]) write(`shop/${file}.svg`, frame({ w: 800, h: 1000, seed: file, dark, title, strokes: file.startsWith("poster") ? 5 : 2, sub: file.startsWith("poster") ? "PLACEHOLDER · POSTER" : "PLACEHOLDER · BOOK" }));

console.log("Placeholder images written to", root);
