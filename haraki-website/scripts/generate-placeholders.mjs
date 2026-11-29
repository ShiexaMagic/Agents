// Generates the monochrome placeholder images in /public/images (run: npm run placeholders).
// Replace the generated files with real photos at any time — keep the paths in src/content/*.ts in sync.
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "public", "images");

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

function silhouette(w, h, seed) {
  const r = rng(seed);
  const cx = w / 2 + (r() - 0.5) * w * 0.1;
  return `<g fill="#3a3a3a"><circle cx="${cx}" cy="${h * 0.38}" r="${w * 0.17}"/><path d="M${cx - w * 0.36},${h} C${cx - w * 0.34},${h * 0.66} ${cx - w * 0.16},${h * 0.58} ${cx},${h * 0.58} C${cx + w * 0.16},${h * 0.58} ${cx + w * 0.34},${h * 0.66} ${cx + w * 0.36},${h} Z"/></g>`;
}

function write(rel, svg) {
  const file = path.join(root, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, svg);
}

// Performances
for (const [slug, title] of [
  ["medea", "Medea"],
  ["the-seagull", "The Seagull"],
  ["the-little-prince", "The Little Prince"],
  ["hamlet", "Hamlet"],
  ["the-cherry-orchard", "The Cherry Orchard"],
  ["the-knight-in-the-panthers-skin", "The Knight in the Panther's Skin"],
  ["waiting-for-godot", "Waiting for Godot"],
]) write(`performances/${slug}.svg`, frame({ w: 1200, h: 800, seed: slug, title: title.length > 22 ? "The Knight…" : title, sub: "PLACEHOLDER · PERFORMANCE PHOTO", strokes: 4 }));

// Courses
for (const [slug, title] of [["little-actors", "Little Actors"], ["teen-studio", "Teen Studio"], ["acting-intensive", "Acting Intensive"], ["adult-workshop", "Adult Workshop"]])
  write(`courses/${slug}.svg`, frame({ w: 800, h: 600, seed: slug, title, sub: "PLACEHOLDER · CLASS PHOTO", strokes: 3 }));

// Team portraits
for (const name of ["director", "actor-1", "actor-2", "actor-3", "actor-4", "teacher-1", "teacher-2", "teacher-3"])
  write(`team/${name}.svg`, frame({ w: 800, h: 1000, seed: name, strokes: 1, sub: "PLACEHOLDER · PORTRAIT", extra: silhouette(800, 1000, name) }));

// Gallery
const portraitGallery = new Set([2, 5, 9]);
for (let i = 1; i <= 9; i++) {
  const [w, h] = portraitGallery.has(i) ? [800, 1000] : [1200, 800];
  write(`gallery/photo-${i}.svg`, frame({ w, h, seed: `gallery-${i}`, dark: i % 4 !== 0, strokes: 5, sub: `PLACEHOLDER · PHOTO ${i}` }));
}
for (let i = 1; i <= 2; i++) write(`gallery/video-${i}.svg`, frame({ w: 1280, h: 720, seed: `video-${i}`, strokes: 3, sub: `PLACEHOLDER · VIDEO ${i}` }));

// Shop — books (light covers) and posters (dark)
for (const [file, title, dark] of [
  ["book-medea", "MEDEA", false],
  ["book-medea-2", "", false],
  ["book-first-seasons", "SEASONS", false],
  ["book-new-plays", "NEW PLAYS", false],
  ["poster-medea", "MEDEA", true],
  ["poster-the-seagull", "SEAGULL", true],
  ["poster-logo", "HARAKI", true],
  ["poster-season", "2026/27", true],
]) write(`shop/${file}.svg`, frame({ w: 800, h: 1000, seed: file, dark, title, strokes: file.startsWith("poster") ? 5 : 2, sub: file.startsWith("poster") ? "PLACEHOLDER · POSTER" : "PLACEHOLDER · BOOK" }));

console.log("Placeholder images written to", root);
