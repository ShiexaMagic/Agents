/* eslint-disable @typescript-eslint/no-explicit-any -- the importer works on loosely-typed document data */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Payload } from "payload";
import sharp from "sharp";
import type { Localized } from "./data/types";

/** Context passed to every write: skips page revalidation and lets required image fields stay empty. */
export const SEED_CONTEXT = { disableRevalidate: true, seeding: true };

// ---------------------------------------------------------------- logging
export class SeedLog {
  errors: string[] = [];
  created = 0;
  updated = 0;
  unchanged = 0;
  kept = 0;
  info(msg: string) {
    console.log(`[seed] ${msg}`);
  }
  error(scope: string, err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    this.errors.push(`${scope}: ${message}`);
    console.error(`[seed] ERROR ${scope}: ${message}`);
  }
}

// ---------------------------------------------------------------- helpers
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
    if (typeof saved.id === "string") out.id = saved.id;
    for (const k of Object.keys(en)) out[k] = alignIds(en[k], saved[k]);
    return out;
  }
  return en;
}

/** JSON with sorted keys, so equal content always gives the same hash. */
function stable(value: any): string {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stable(value[k])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value ?? null);
}
export const hash = (value: any) => createHash("sha256").update(stable(value)).digest("hex").slice(0, 32);

const VOLATILE = new Set(["id", "createdAt", "updatedAt", "seed", "_order", "globalType", "_status"]);
/** The editable content of a document (both locales), without ids, timestamps and import bookkeeping. */
function contentOf(value: any): any {
  if (Array.isArray(value)) return value.map(contentOf);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) if (!VOLATILE.has(k) && v !== null && v !== undefined) out[k] = contentOf(v);
    return out;
  }
  return value;
}
export const contentHash = (doc: any) => hash(contentOf(doc));

/** Created and last saved within this window = written by an importer only, never edited by a person. */
const UNEDITED_MS = 60_000;
export function neverEdited(doc: { createdAt?: string; updatedAt?: string }) {
  if (!doc.createdAt || !doc.updatedAt) return false;
  return Math.abs(new Date(doc.updatedAt).getTime() - new Date(doc.createdAt).getTime()) <= UNEDITED_MS;
}

// ---------------------------------------------------------------- registry (keys ever created)
/** Stored in the hidden "seed-state" global: every key ever imported, and the media id of each imported image. */
export class Registry {
  private keys = new Set<string>();
  media = new Map<string, number>();
  private dirty = false;
  async load(payload: Payload) {
    const g: any = await payload.findGlobal({ slug: "seed-state" as any, depth: 0 });
    const state = g?.keys;
    const keys = Array.isArray(state) ? state : Array.isArray(state?.created) ? state.created : [];
    for (const k of keys) this.keys.add(k);
    for (const [name, id] of Object.entries(state?.media ?? {})) this.media.set(name, Number(id));
  }
  has(key: string) {
    return this.keys.has(key);
  }
  add(key: string) {
    if (!this.keys.has(key)) {
      this.keys.add(key);
      this.dirty = true;
    }
  }
  setMedia(name: string, id: number) {
    if (this.media.get(name) !== id) {
      this.media.set(name, id);
      this.dirty = true;
    }
  }
  async save(payload: Payload) {
    if (!this.dirty) return;
    const data = { created: [...this.keys].sort(), media: Object.fromEntries([...this.media].sort()) };
    await payload.updateGlobal({ slug: "seed-state" as any, data: { keys: data } as any, context: SEED_CONTEXT });
  }
}

// ---------------------------------------------------------------- images
const imagesDir = path.resolve(process.cwd(), "src/seed/images");

export class Images {
  /** On Vercel, files written without Blob storage would be lost — skip uploads instead. */
  readonly enabled: boolean;
  private cache = new Map<string, number>();
  constructor(
    private payload: Payload,
    private log: SeedLog,
    private registry: Registry,
  ) {
    const hasBlob = /^vercel_blob_rw_[a-z\d]+_[a-z\d]+$/i.test(process.env.BLOB_READ_WRITE_TOKEN || "");
    this.enabled = hasBlob || !process.env.VERCEL;
    if (!this.enabled) {
      log.error(
        "media",
        "BLOB_READ_WRITE_TOKEN is missing or invalid on Vercel — image uploads are skipped (content is imported without images). Connect a Vercel Blob store that provides BLOB_READ_WRITE_TOKEN and redeploy.",
      );
    } else {
      log.info(`media storage: ${hasBlob ? "Vercel Blob" : "local disk (./media)"}`);
    }
  }

  /** Uploads a placeholder SVG (rasterised to JPEG). Returns the media id, or undefined on failure. */
  async get(file: string, alt: Localized): Promise<number | undefined> {
    if (!this.enabled) return undefined;
    const name = `${file.replace(/\.svg$/, "").replace(/[/]/g, "-")}.jpg`;
    if (this.cache.has(name)) return this.cache.get(name);
    try {
      // Reuse the image imported earlier (Payload may have renamed the file, so look it up by id).
      const known = this.registry.media.get(name);
      if (known) {
        const doc = await this.payload.findByID({ collection: "media", id: known, depth: 0, disableErrors: true });
        if (doc) {
          this.cache.set(name, known);
          return known;
        }
      }
      const svg = await readFile(path.join(imagesDir, file));
      const data = await sharp(svg, { density: 144 }).jpeg({ quality: 82 }).toBuffer();
      const doc: any = await this.payload.create({
        collection: "media",
        data: { alt: alt.ka },
        locale: "ka",
        file: { data, mimetype: "image/jpeg", name, size: data.length },
        context: SEED_CONTEXT,
      });
      await this.payload.update({ collection: "media", id: doc.id, data: { alt: alt.en }, locale: "en", context: SEED_CONTEXT });
      this.cache.set(name, doc.id);
      this.registry.setMedia(name, doc.id);
      return doc.id;
    } catch (err) {
      this.log.error(`media ${file}`, err);
      return undefined;
    }
  }
}

// ---------------------------------------------------------------- upsert logic
async function writeBilingual(payload: Payload, collection: any, data: any, id?: number) {
  const { ka, en } = splitLocales(data);
  const saved: any = id
    ? await payload.update({ collection, id, data: ka, locale: "ka", context: SEED_CONTEXT, depth: 0 })
    : await payload.create({ collection, data: ka, locale: "ka", context: SEED_CONTEXT, depth: 0 });
  await payload.update({ collection, id: saved.id, data: alignIds(en, saved), locale: "en", context: SEED_CONTEXT, depth: 0 });
  return saved.id as number;
}

const readDoc = (payload: Payload, collection: any, id: number) =>
  payload.findByID({ collection, id, locale: "all" as any, depth: 0, context: SEED_CONTEXT });

/**
 * Creates or refreshes one imported document.
 * - missing → created (unless it was created before and deleted by an editor)
 * - present and untouched since the last import → updated when the imported content changed
 * - edited by a person since the import → left alone
 * `resolve` attaches images; when an image is missing the document is marked incomplete and retried next time.
 */
export async function upsert(
  ctx: { payload: Payload; log: SeedLog; registry: Registry; imagesEnabled?: boolean },
  collection: string,
  key: string,
  data: any,
  resolve?: () => Promise<{ fields: any; complete: boolean }>,
) {
  const { payload, log, registry } = ctx;
  const fullKey = `${collection}:${key}`;
  const sourceHash = hash(data);
  const found = await payload.find({ collection: collection as any, where: { "seed.key": { equals: fullKey } }, limit: 1, depth: 0 });
  const existing: any = found.docs[0];

  if (!existing && registry.has(fullKey)) {
    log.info(`skip ${fullKey} (deleted in the admin — not re-created)`);
    return;
  }
  let stale: Record<string, null> = {};
  if (existing) {
    const currentDoc = await readDoc(payload, collection, existing.id);
    const current = contentHash(currentDoc);
    if (current !== existing.seed?.contentHash) {
      log.kept++;
      log.info(`keep ${fullKey} (edited in the admin)`);
      return;
    }
    // Imported without images earlier: retry only when image storage works now.
    const incompleteOnly = existing.seed?.sourceHash === `incomplete:${sourceHash}` && ctx.imagesEnabled === false;
    if (existing.seed?.sourceHash === sourceHash || incompleteOnly) {
      log.unchanged++;
      return;
    }
  }

  const images = resolve ? await resolve() : { fields: {}, complete: true };
  if (existing) {
    // Fields the imported item no longer has are cleared, so a refreshed document equals its source.
    const currentDoc = contentOf(await readDoc(payload, collection, existing.id));
    stale = Object.fromEntries(Object.keys(currentDoc).filter((k) => !(k in data) && !(k in images.fields)).map((k) => [k, null]));
  }
  // `undefined` would be ignored by Payload — use null so that removed values are really cleared.
  const explicit = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v === undefined ? null : v]));
  const id = await writeBilingual(payload, collection, { ...stale, ...explicit, ...images.fields }, existing?.id);
  const after = contentHash(await readDoc(payload, collection, id));
  await payload.update({
    collection: collection as any,
    id,
    data: { seed: { key: fullKey, sourceHash: images.complete ? sourceHash : `incomplete:${sourceHash}`, contentHash: after } } as any,
    context: SEED_CONTEXT,
    depth: 0,
  });
  registry.add(fullKey);
  if (existing) {
    log.updated++;
    log.info(`updated ${fullKey}`);
  } else {
    log.created++;
  }
}

/** Same rules for globals: filled when never saved, refreshed only if untouched since the last import. */
export async function upsertGlobal(ctx: { payload: Payload; log: SeedLog }, slug: string, data: any) {
  const { payload, log } = ctx;
  const current: any = await payload.findGlobal({ slug: slug as any, locale: "all" as any, depth: 0 });
  const sourceHash = hash(data);
  if (current?.seed?.key) {
    if (contentHash(current) !== current.seed.contentHash) {
      log.kept++;
      log.info(`keep global ${slug} (edited in the admin)`);
      return;
    }
    if (current.seed.sourceHash === sourceHash) {
      log.unchanged++;
      return;
    }
  } else if (current?.updatedAt) {
    if (!neverEdited(current)) {
      log.kept++;
      log.info(`keep global ${slug} (saved in the admin before the importer existed)`);
      return;
    }
    log.info(`legacy: refreshing global ${slug} (written by the old importer, never edited)`);
  }
  const { ka, en } = splitLocales(data);
  const saved: any = await payload.updateGlobal({ slug: slug as any, data: ka, locale: "ka", context: SEED_CONTEXT, depth: 0 });
  await payload.updateGlobal({ slug: slug as any, data: alignIds(en, saved), locale: "en", context: SEED_CONTEXT, depth: 0 });
  const after: any = await payload.findGlobal({ slug: slug as any, locale: "all" as any, depth: 0 });
  await payload.updateGlobal({
    slug: slug as any,
    data: { seed: { key: `global:${slug}`, sourceHash, contentHash: contentHash(after) } } as any,
    context: SEED_CONTEXT,
    depth: 0,
  });
  if (current?.seed?.key) {
    log.updated++;
    log.info(`updated global ${slug}`);
  } else {
    log.created++;
  }
}
