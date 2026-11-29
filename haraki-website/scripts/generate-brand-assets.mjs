// Generates favicon / app icons and the default Open Graph image from public/logo.svg.
// Requires Playwright (npx playwright install chromium). Run: npm run brand-assets
import { readFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
// Playwright is not a project dependency: use a global install (NODE_PATH) or `npm i -D playwright`.
const { chromium } = createRequire(import.meta.url)("playwright");

const root = path.resolve(import.meta.dirname, "..");
const logo = readFileSync(path.join(root, "public/logo.svg"), "utf8").replace(/<svg /, '<svg style="height:100%;width:auto;display:block" ');

const browser = await chromium.launch();
const page = await browser.newPage();

async function render(file, w, h, body) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><html><body style="margin:0;width:${w}px;height:${h}px;overflow:hidden">${body}</body></html>`);
  await page.screenshot({ path: path.join(root, file), omitBackground: false });
  console.log("wrote", file);
}

// Square icon: white brush mark on black (crisp in browser tabs, works on light & dark UIs)
const icon = (size) => `<div style="width:${size}px;height:${size}px;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center"><div style="height:${Math.round(size * 0.9)}px">${logo}</div></div>`;
await render("src/app/icon.png", 512, 512, icon(512));
await render("src/app/apple-icon.png", 180, 180, icon(180));

// Open Graph image 1200×630
await render(
  "public/og-image.png",
  1200,
  630,
  `<div style="width:1200px;height:630px;background:radial-gradient(ellipse at 30% 40%,#222,#000 70%);color:#fff;display:flex;align-items:center;gap:72px;padding:0 96px;box-sizing:border-box;font-family:Helvetica,Arial,sans-serif">
     <div style="height:540px;flex:none">${logo}</div>
     <div><div style="font-size:30px;letter-spacing:10px;color:#bdbdbd">THEATRE &amp; SCHOOL · TBILISI</div>
     <div style="font-size:96px;font-weight:800;line-height:1;margin-top:24px">Theatre<br/>Company<br/>Haraki</div></div>
   </div>`,
);

await browser.close();
