/* eslint-disable @typescript-eslint/no-explicit-any -- the importer works on loosely-typed document data */
import { createHash } from "node:crypto";
import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { list, put } from "@vercel/blob";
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
/** Fields added to the schema after documents were first imported; empty values are ignored when comparing. */
const LATE_FIELDS = new Set(["posters"]);
/** The editable content of a document (both locales), without ids, timestamps and import bookkeeping. */
function contentOf(value: any): any {
  if (Array.isArray(value)) return value.map(contentOf);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) {
      if (VOLATILE.has(k) || v === null || v === undefined) continue;
      if (LATE_FIELDS.has(k) && Array.isArray(v) && v.length === 0) continue;
      out[k] = contentOf(v);
    }
    return out;
  }
  return value;
}
export const contentHash = (doc: any) => hash(contentOf(doc));

/**
 * Edited by a person? Set by the `seed` field hook whenever a logged-in user saves the document.
 * (Comparing content hashes gave false positives when schema changes or an interrupted import
 * changed a document without a person touching it.)
 */
export const humanEdited = (doc: any) => doc?.seed?.humanEdited === true;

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
  markDirty() {
    this.dirty = true;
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
  enabled: boolean;
  private readonly blob: boolean;
  private failures = 0;
  private cache = new Map<string, number>();
  constructor(
    private payload: Payload,
    private log: SeedLog,
    private registry: Registry,
  ) {
    this.blob = /^vercel_blob_rw_[a-z\d]+_[a-z\d]+$/i.test(process.env.BLOB_READ_WRITE_TOKEN || "");
    this.enabled = this.blob || !process.env.VERCEL;
    if (!this.enabled) {
      log.error(
        "media",
        "BLOB_READ_WRITE_TOKEN is missing or invalid on Vercel — image uploads are skipped (content is imported without images). Connect a Vercel Blob store that provides BLOB_READ_WRITE_TOKEN and redeploy.",
      );
    } else {
      log.info(`media storage: ${this.blob ? "Vercel Blob" : "local disk (./media)"}`);
    }
  }

  /**
   * Checks once that the Blob store accepts the token (short timeout, no long retry loop), so a
   * wrong or revoked token cannot stall the build: images are then skipped like without storage
   * and retried on the next deploy. Existing media is left alone.
   */
  async init(): Promise<void> {
    if (!this.enabled || !this.blob) return;
    const retries = process.env.VERCEL_BLOB_RETRIES;
    process.env.VERCEL_BLOB_RETRIES = "0";
    try {
      await list({ limit: 1, token: process.env.BLOB_READ_WRITE_TOKEN, abortSignal: AbortSignal.timeout(20_000) });
    } catch (err) {
      this.enabled = false;
      this.log.error(
        "media",
        `Vercel Blob is not reachable with BLOB_READ_WRITE_TOKEN (${err instanceof Error ? err.message : String(err)}) — image uploads are skipped this time; content is imported without images and they are added on a later deploy.`,
      );
    } finally {
      if (retries === undefined) delete process.env.VERCEL_BLOB_RETRIES;
      else process.env.VERCEL_BLOB_RETRIES = retries;
    }
  }

  /**
   * Makes sure every image file behind the importer's media documents really exists in storage
   * (Vercel Blob: HEAD of the original and every size; local disk: the files in ./media). Media
   * documents created while storage was elsewhere (e.g. local disk before Blob was connected) point at
   * files that are missing — those are uploaded again INTO THE SAME document, so its id and every
   * reference stay. Media uploaded by people is only reported, never touched.
   */
  async repairMissingFiles(): Promise<void> {
    if (!this.enabled) return;
    const sources = await seedImageIndex();
    const managedName = new Map<number, string>();
    for (const [name, id] of this.registry.media) managedName.set(id, name);
    const res = await this.payload.find({ collection: "media", depth: 0, limit: 10000, pagination: false });
    const docs = res.docs as any[];
    const missing: any[] = [];
    let unknown = 0;
    await eachLimit(docs, 6, async (doc) => {
      const state = await fileState(doc, this.blob);
      if (state === "unknown") unknown++;
      if (state === "missing") missing.push(doc);
    });
    this.log.info(`media: checked ${docs.length} file set(s) — ${missing.length} missing, ${unknown} unknown`);
    if (unknown) this.log.info(`media: could not check ${unknown} file(s) (storage not reachable) — left as they are`);
    let repaired = 0;
    for (const doc of missing.sort((a, b) => a.id - b.id)) {
      const name = managedName.get(doc.id) ?? (sources.has(doc.filename) ? doc.filename : undefined);
      const file = name ? sources.get(name) : undefined;
      if (!file) {
        this.log.info(`WARNING media #${doc.id} "${doc.filename}": file is missing in storage (uploaded in the admin — please upload it again)`);
        continue;
      }
      try {
        const data = await loadSeedImage(file);
        if (this.blob) {
          // Write the files straight to the Blob paths the document already points at (original + each
          // size), bypassing the storage plugin's update hooks, then check that they are really there.
          await putMissingBlobFiles(doc, data);
          if ((await fileState(doc, true)) !== "ok") throw new Error("files still missing after upload");
          repaired++;
          continue;
        }
        await this.payload.update({
          collection: "media",
          id: doc.id,
          data: {},
          file: { data, mimetype: "image/jpeg", name: doc.filename, size: data.length },
          overwriteExistingFiles: true,
          context: SEED_CONTEXT,
          depth: 0,
        });
        repaired++;
      } catch (err) {
        this.log.error(`media re-upload ${doc.filename}`, err);
      }
    }
    this.log.info(`media: re-uploaded ${repaired} missing file(s)${missing.length ? ` (${missing.length} missing)` : ""}`);
  }

  /** Media names used in this run — anything else imported earlier and now unreferenced can go. */
  readonly used = new Set<string>();

  /**
   * Uploads an image from src/seed/images (JPEG as is, SVG placeholders rasterised to JPEG) with
   * Georgian/English alt text and an optional credit. Portrait images get a focal point near the
   * top so landscape crops keep faces. Returns the media id, or undefined on failure.
   */
  async get(file: string, alt: Localized, credit?: Localized): Promise<number | undefined> {
    const isSvg = file.endsWith(".svg");
    // Placeholders keep their historical names (e.g. "shop-book-1.jpg"); real photos keep their file name.
    const name = isSvg ? `${file.replace(/\.svg$/, "").replace(/[/]/g, "-")}.jpg` : path.basename(file);
    this.used.add(name);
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
      // Without working storage only images imported earlier can be attached.
      if (!this.enabled) return undefined;
      const data = await loadSeedImage(file);
      const meta = await sharp(data).metadata();
      const portrait = (meta.height ?? 0) > (meta.width ?? 0) * 1.1;
      const doc: any = await this.payload.create({
        collection: "media",
        data: { alt: alt.ka, credit: credit?.ka, ...(portrait ? { focalX: 50, focalY: 30 } : {}) },
        locale: "ka",
        file: { data, mimetype: "image/jpeg", name, size: data.length },
        context: SEED_CONTEXT,
      });
      await this.payload.update({ collection: "media", id: doc.id, data: { alt: alt.en, credit: credit?.en }, locale: "en", context: SEED_CONTEXT });
      this.cache.set(name, doc.id);
      this.registry.setMedia(name, doc.id);
      this.failures = 0;
      return doc.id;
    } catch (err) {
      this.log.error(`media ${file}`, err);
      // Storage broke mid-run: stop uploading instead of failing slowly on every image.
      if (++this.failures >= 3) {
        this.enabled = false;
        this.log.error("media", "3 uploads in a row failed — remaining image uploads are skipped this run.");
      }
      return undefined;
    }
  }
}

/** Reads an image from src/seed/images; SVG placeholders are rasterised to JPEG. */
async function loadSeedImage(file: string): Promise<Buffer> {
  const raw = await readFile(path.join(imagesDir, file));
  return file.endsWith(".svg") ? sharp(raw, { density: 144 }).jpeg({ quality: 82 }).toBuffer() : raw;
}

/** Media name (as `Images.get` stores it) → source file under src/seed/images. */
async function seedImageIndex(): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  const entries = await readdir(imagesDir, { recursive: true });
  for (const rel of entries.map(String)) {
    if (/\.(jpe?g)$/i.test(rel)) out.set(path.basename(rel), rel);
    else if (rel.endsWith(".svg")) out.set(`${rel.replace(/\.svg$/, "").replace(/[/\\]/g, "-")}.jpg`, rel);
  }
  return out;
}

/**
 * Uploads a media document's original and its generated sizes directly to Vercel Blob at the exact
 * paths its URLs use (the path after the store host), resizing the source image to each size's
 * recorded width × height.
 */
async function putMissingBlobFiles(doc: any, data: Buffer): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const targets: { url: string; width?: number; height?: number }[] = [{ url: doc.url }];
  for (const s of Object.values(doc.sizes ?? {}) as any[]) {
    if (s?.url && s?.filename) targets.push({ url: s.url, width: s.width, height: s.height });
  }
  for (const t of targets) {
    if (typeof t.url !== "string" || !/^https?:\/\//.test(t.url)) continue;
    const pathname = decodeURIComponent(new URL(t.url).pathname.replace(/^\/+/, ""));
    const body =
      t.width && t.height
        ? await sharp(data).resize(t.width, t.height, { fit: "cover" }).jpeg({ quality: 82 }).toBuffer()
        : data;
    await put(pathname, body, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "image/jpeg",
      token,
    });
  }
}

const mediaDir = path.resolve(process.cwd(), "media");
/** "ok" when the original and all generated sizes exist, "missing" when any is gone, "unknown" if unreachable. */
export async function fileState(doc: any, blob: boolean): Promise<"ok" | "missing" | "unknown"> {
  const files = [
    { filename: doc.filename, url: doc.url },
    ...Object.values(doc.sizes ?? {}).map((s: any) => ({ filename: s?.filename, url: s?.url })),
  ].filter((f) => f.filename);
  for (const f of files) {
    if (blob) {
      if (typeof f.url !== "string" || !/^https?:\/\//.test(f.url)) return "unknown";
      try {
        const res = await fetch(f.url, { method: "HEAD", signal: AbortSignal.timeout(15_000) });
        if (res.status === 404) return "missing";
        if (!res.ok) return "unknown";
      } catch {
        return "unknown";
      }
    } else {
      try {
        await access(path.join(mediaDir, f.filename));
      } catch {
        return "missing";
      }
    }
  }
  return "ok";
}

/** Runs `fn` over `items` with at most `limit` calls at a time. */
async function eachLimit<T>(items: T[], limit: number, fn: (item: T) => Promise<void>) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) await fn(items[next++]);
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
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
  /** Describes the images `resolve` attaches (file names), so changing images also triggers a refresh. */
  imageSpec?: unknown,
) {
  const { payload, log, registry } = ctx;
  const fullKey = `${collection}:${key}`;
  const sourceHash = hash(imageSpec === undefined ? data : { data, images: imageSpec });
  const found = await payload.find({ collection: collection as any, where: { "seed.key": { equals: fullKey } }, limit: 1, depth: 0 });
  const existing: any = found.docs[0];

  if (!existing && registry.has(fullKey)) {
    log.info(`skip ${fullKey} (deleted in the admin — not re-created)`);
    return;
  }
  let stale: Record<string, null> = {};
  if (existing) {
    if (humanEdited(existing)) {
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
    if (humanEdited(current)) {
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


/**
 * Removes imported documents whose key is no longer in the import (e.g. replaced placeholders),
 * but only if nobody edited them in the admin. Their keys stay registered, so they are not re-created.
 */
export async function prune(ctx: { payload: Payload; log: SeedLog }, collection: string, currentKeys: string[]) {
  const { payload, log } = ctx;
  const keep = new Set(currentKeys.map((k) => `${collection}:${k}`));
  const docs = await payload.find({ collection: collection as any, where: { "seed.key": { like: `${collection}:` } }, limit: 1000, pagination: false, depth: 0 });
  for (const doc of docs.docs as any[]) {
    const key = doc.seed?.key;
    if (!key || keep.has(key) || !key.startsWith(`${collection}:`)) continue;
    if (humanEdited(doc)) {
      log.info(`keep ${key} (no longer imported, but edited in the admin)`);
      continue;
    }
    await payload.delete({ collection: collection as any, id: doc.id, context: SEED_CONTEXT });
    log.info(`removed ${key} (no longer part of the import)`);
  }
}

/** Every media id referenced by content (collections and globals). */
export async function referencedMediaIds(payload: Payload) {
  const ids = new Set<number>();
  const add = (v: any) => {
    for (const x of Array.isArray(v) ? v : [v]) {
      const id = x && typeof x === "object" ? x.id : x;
      if (typeof id === "number") ids.add(id);
    }
  };
  const fields: Record<string, string[]> = {
    performances: ["cover", "gallery", "posters"],
    products: ["images"],
    "team-members": ["photo"],
    courses: ["image"],
    "gallery-photos": ["image"],
    videos: ["poster"],
    events: ["image", "poster"],
  };
  for (const [collection, names] of Object.entries(fields)) {
    const res = await payload.find({ collection: collection as any, depth: 0, limit: 5000, pagination: false });
    for (const doc of res.docs as any[]) for (const f of names) add(doc[f]);
  }
  const seo: any = await payload.findGlobal({ slug: "seo" as any, depth: 0 });
  add(seo?.ogImage);
  const eventsPage: any = await payload.findGlobal({ slug: "events-page" as any, depth: 0 });
  for (const x of eventsPage?.series ?? []) {
    add(x.image);
    add(x.posters);
  }
  return ids;
}

/** Deletes images this importer uploaded earlier that are no longer used and not referenced anywhere. */
export async function cleanupUnusedMedia(ctx: { payload: Payload; log: SeedLog; registry: Registry }, used: Set<string>) {
  const { payload, log, registry } = ctx;
  const referenced = await referencedMediaIds(payload);
  for (const [name, id] of [...registry.media]) {
    if (used.has(name) || referenced.has(id)) continue;
    try {
      const doc = await payload.findByID({ collection: "media", id, depth: 0, disableErrors: true });
      if (doc) await payload.delete({ collection: "media", id, context: SEED_CONTEXT });
      registry.media.delete(name);
      registry.markDirty();
      log.info(`removed unused image ${name}`);
    } catch (err) {
      log.error(`media cleanup ${name}`, err);
    }
  }
}
