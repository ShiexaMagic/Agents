/* eslint-disable @typescript-eslint/no-explicit-any -- seed helpers work on loosely-typed document data */
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Payload } from "payload";
import sharp from "sharp";
import type { Localized } from "./data/types";

export const SEED_CONTEXT = { disableRevalidate: true };

/** Lexical rich-text document made of plain paragraphs. */
export function richText(paragraphs: string[]) {
  return {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction: "ltr",
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction: "ltr",
        textFormat: 0,
        textStyle: "",
        children: [{ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 }],
      })),
    },
  };
}

/** Splits { ka, en } values in a nested object into two per-locale objects. */
export function splitLocales(value: any): { ka: any; en: any } {
  if (Array.isArray(value)) {
    const parts = value.map(splitLocales);
    return { ka: parts.map((p) => p.ka), en: parts.map((p) => p.en) };
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 2 && keys.includes("ka") && keys.includes("en")) return { ka: value.ka, en: value.en };
    const ka: any = {};
    const en: any = {};
    for (const [k, v] of Object.entries(value)) {
      const p = splitLocales(v);
      ka[k] = p.ka;
      en[k] = p.en;
    }
    return { ka, en };
  }
  return { ka: value, en: value };
}

/** Copies array-row ids from the saved Georgian document into the English update (keeps rows aligned). */
function alignIds(en: any, saved: any): any {
  if (Array.isArray(en) && Array.isArray(saved)) return en.map((row, i) => alignIds(row, saved[i]));
  if (en && typeof en === "object" && saved && typeof saved === "object") {
    const out: any = { ...en };
    if (saved.id && !Array.isArray(en) && "id" in saved && typeof saved.id === "string") out.id = saved.id;
    for (const k of Object.keys(en)) out[k] = alignIds(en[k], saved[k]);
    return out;
  }
  return en;
}

/** Creates a document from data that contains { ka, en } values (Georgian first, then English). */
export async function createBilingual(payload: Payload, collection: any, data: any) {
  const { ka, en } = splitLocales(data);
  const doc: any = await payload.create({ collection, data: ka, locale: "ka", context: SEED_CONTEXT, depth: 0 });
  await payload.update({ collection, id: doc.id, data: alignIds(en, doc), locale: "en", context: SEED_CONTEXT, depth: 0 });
  return doc;
}

export async function updateGlobalBilingual(payload: Payload, slug: any, data: any) {
  const { ka, en } = splitLocales(data);
  const doc: any = await payload.updateGlobal({ slug, data: ka, locale: "ka", context: SEED_CONTEXT, depth: 0 });
  await payload.updateGlobal({ slug, data: alignIds(en, doc), locale: "en", context: SEED_CONTEXT, depth: 0 });
}

const imagesDir = path.resolve(process.cwd(), "src/seed/images");
const mediaCache = new Map<string, number>();

/**
 * Uploads a placeholder image (SVG from src/seed/images, rasterised to JPEG like a real photo).
 * Idempotent: an image with the same file name is reused.
 */
export async function uploadImage(payload: Payload, src: string, alt: Localized): Promise<number> {
  const rel = src.replace(/^\/images\//, "");
  const name = `${rel.replace(/\.svg$/, "").replace(/[\/]/g, "-")}.jpg`;
  if (mediaCache.has(name)) return mediaCache.get(name)!;
  const existing = await payload.find({ collection: "media", where: { filename: { equals: name } }, limit: 1, depth: 0 });
  if (existing.docs[0]) {
    mediaCache.set(name, existing.docs[0].id as number);
    return existing.docs[0].id as number;
  }
  const svg = await readFile(path.join(imagesDir, rel));
  const data = await sharp(svg, { density: 144 }).jpeg({ quality: 82 }).toBuffer();
  const doc: any = await payload.create({
    collection: "media",
    data: { alt: alt.ka },
    locale: "ka",
    file: { data, mimetype: "image/jpeg", name, size: data.length },
    context: SEED_CONTEXT,
  });
  await payload.update({ collection: "media", id: doc.id, data: { alt: alt.en }, locale: "en", context: SEED_CONTEXT });
  mediaCache.set(name, doc.id);
  return doc.id;
}

export async function isEmpty(payload: Payload, collection: any) {
  const { totalDocs } = await payload.count({ collection });
  return totalDocs === 0;
}

export const loc = (ka: string, en: string): Localized => ({ ka, en });
