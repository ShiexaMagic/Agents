/* eslint-disable @typescript-eslint/no-explicit-any -- works on loosely-typed documents */
/**
 * ONE-TIME CLEANUP of documents written by the first, pre-marker importer (git 60f36c6, src/seed/data/*).
 * Those documents have no `seed` marker, so the current importer would treat them as hand-made and
 * create duplicates next to them. For each legacy document that
 *   1. exactly matches an item of that old import (slug, or title/name in BOTH languages), and
 *   2. was never edited by a person (updatedAt within a few seconds of createdAt),
 * we either ADOPT it (attach the marker of the equivalent new item, so the normal refresh updates it)
 * or DELETE it (the new import dropped/renamed it, or already has its own copy).
 * Anything that does not match, or was edited, is left alone.
 */
import type { Payload } from "payload";
import { contentHash, neverEdited, SEED_CONTEXT, type Registry, type SeedLog } from "./lib";

type Match =
  | { by: "slug"; value: string; target: string | null }
  | { by: "title" | "name" | "caption"; ka: string; en: string; target: string | null }
  | { by: "youtube"; value: string; target: string | null };

/** Legacy items → key of the equivalent item in the current import (null = no equivalent: delete). */
export const LEGACY: Record<string, Match[]> = {
  performances: [
    { by: "slug", value: "jocasta-raw-material", target: "jocasta-raw-material" },
    { by: "slug", value: "persephone", target: "persephone" },
    { by: "slug", value: "hamlet", target: "hamlet" },
    { by: "slug", value: "berserkers-at-home", target: "berserkers-at-home" },
    { by: "slug", value: "berserkers-mission", target: null }, // split into berserkers-i-mission / …-remembering-a-myth
    { by: "slug", value: "ha", target: "ha" },
    { by: "slug", value: "pathetic-monologues", target: "pathetic-monologues" },
    { by: "slug", value: "three-sisters", target: "three-sisters" },
  ],
  events: [
    { by: "title", ka: "OPUS", en: "OPUS", target: null },
    { by: "title", ka: "Screen Sounds × HARAKI", en: "Screen Sounds × HARAKI", target: null },
    { by: "title", ka: "პოეზიისა და პიესების კითხვის საღამოები", en: "Poetry and play-reading nights", target: null },
    { by: "title", ka: "წიგნების პრეზენტაციები", en: "Book presentations", target: null },
    { by: "title", ka: "ექსპერიმენტული ოპერა „კაქტუსი“", en: "Experimental opera “Cactus”", target: null },
  ],
  "team-members": [
    { by: "name", ka: "სანდრო კალანდაძე", en: "Sandro Kalandadze", target: "kalandadze" },
    { by: "name", ka: "მარიამ მეღვინეთუხუცესი", en: "Mariam Megvinetukhutsesi", target: "megvinyte" },
    { by: "name", ka: "ანანო მახარაძე", en: "Anano Makharadze", target: "makharadze" },
    { by: "name", ka: "ნინი იაშვილი", en: "Nini Iashvili", target: "iashvili" },
    { by: "name", ka: "გვანცა ენუქიძე", en: "Gvantsa Enukidze", target: "enukidze" },
    { by: "name", ka: "ანა ნიკოლაშვილი", en: "Ana Nikolashvili", target: "nikolashvili" },
    { by: "name", ka: "მათე ხიდეშელი", en: "Mate Khidesheli", target: "khidesheli" },
    { by: "name", ka: "სოფიკო გვიმრაძე", en: "Sopiko Gvimradze", target: "gvimradze" },
    { by: "name", ka: "შალვა დევდარიანი", en: "Shalva Devdariani", target: "devdariani" },
    { by: "name", ka: "გიორგი ჯამბურია", en: "Giorgi Jamburia", target: "jamburia" },
    { by: "name", ka: "ანასტასია ჭანტურაია", en: "Anastasia Chanturaia", target: "chanturaia" },
    { by: "name", ka: "ილია კორკაშვილი", en: "Ilia Korkashvili", target: "korkashvili" },
    { by: "name", ka: "პედაგოგი (დროებითი)", en: "Teacher (placeholder)", target: null },
  ],
  courses: ["little-actors", "teen-studio", "acting-intensive", "adult-workshop"].map((value) => ({ by: "slug" as const, value, target: null })),
  products: ["sample-book-1", "sample-book-2", "sample-book-3", "sample-poster-1", "sample-poster-2", "sample-poster-3", "sample-poster-4"].map((value) => ({
    by: "slug" as const,
    value,
    target: null,
  })),
  "gallery-photos": [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ by: "caption" as const, ka: `დროებითი ფოტო ${n}`, en: `Placeholder photo ${n}`, target: `photo-${n}` })),
  videos: [
    { by: "youtube", value: "aqz-KE-bpKQ", target: "video-1" },
    { by: "youtube", value: "ScMzIvxBSi4", target: "video-2" },
  ],
};

const text = (v: any, l: "ka" | "en") => (typeof v === "string" ? v : (v?.[l] ?? ""));

function matches(doc: any, m: Match) {
  switch (m.by) {
    case "slug":
      return doc.slug === m.value;
    case "youtube":
      return doc.youtube === m.value;
    default:
      return text(doc[m.by], "ka") === m.ka && text(doc[m.by], "en") === m.en;
  }
}

export async function cleanupLegacy(ctx: { payload: Payload; log: SeedLog; registry: Registry }) {
  const { payload, log, registry } = ctx;
  for (const [collection, items] of Object.entries(LEGACY)) {
    try {
      const unmarked = await payload.find({
        collection: collection as any,
        locale: "all" as any,
        depth: 0,
        limit: 1000,
        pagination: false,
        where: { or: [{ "seed.key": { exists: false } }, { "seed.key": { equals: null } }, { "seed.key": { equals: "" } }] } as any,
      });
      for (const doc of unmarked.docs as any[]) {
        const m = items.find((x) => matches(doc, x));
        if (!m || !neverEdited(doc)) continue;
        const label = `${collection} #${doc.id} (${m.by === "slug" || m.by === "youtube" ? m.value : m.en})`;
        const targetKey = m.target ? `${collection}:${m.target}` : null;
        const taken = targetKey
          ? (await payload.find({ collection: collection as any, where: { "seed.key": { equals: targetKey } }, limit: 1, depth: 0 })).totalDocs > 0
          : true;
        if (targetKey && !taken) {
          await payload.update({
            collection: collection as any,
            id: doc.id,
            // sourceHash "legacy" never equals a real hash → the normal import refreshes it right after.
            data: { seed: { key: targetKey, sourceHash: "legacy", contentHash: contentHash(doc) } } as any,
            context: SEED_CONTEXT,
            depth: 0,
          });
          registry.add(targetKey);
          log.info(`legacy: adopted ${label} as ${targetKey}`);
        } else {
          await payload.delete({ collection: collection as any, id: doc.id, context: SEED_CONTEXT });
          log.info(`legacy: deleted ${label}${targetKey ? ` (duplicate of ${targetKey})` : ""}`);
        }
      }
    } catch (err) {
      log.error(`legacy ${collection}`, err);
    }
  }
}

/** Image files the old importer uploaded (e.g. "performances-hamlet.jpg", Payload may add "-1"). */
const LEGACY_MEDIA = /^(performances|team|courses|gallery|shop)-[a-z0-9-]+\.jpg$/;

/**
 * Deletes legacy images that nothing references any more (their files were written to the build
 * machine's disk and never existed on the live site). Images imported by the current importer are kept.
 */
export async function cleanupLegacyMedia(ctx: { payload: Payload; log: SeedLog; registry: Registry }) {
  const { payload, log, registry } = ctx;
  const known = new Set(registry.media.values());
  const refs: [string, string][] = [
    ["performances", "cover"],
    ["performances", "gallery"],
    ["products", "images"],
    ["team-members", "photo"],
    ["courses", "image"],
    ["gallery-photos", "image"],
    ["videos", "poster"],
  ];
  try {
    const media = await payload.find({ collection: "media", depth: 0, limit: 2000, pagination: false });
    const seoGlobal: any = await payload.findGlobal({ slug: "seo", depth: 0 });
    for (const m of media.docs as any[]) {
      if (known.has(m.id) || !LEGACY_MEDIA.test(String(m.filename)) || !neverEdited(m)) continue;
      let used = seoGlobal?.ogImage === m.id;
      for (const [collection, field] of refs) {
        if (used) break;
        const r = await payload.find({ collection: collection as any, where: { [field]: { in: [m.id] } }, limit: 1, depth: 0 });
        used = r.totalDocs > 0;
      }
      if (used) continue;
      try {
        await payload.delete({ collection: "media", id: m.id, context: SEED_CONTEXT });
        log.info(`legacy: deleted unused image #${m.id} (${m.filename})`);
      } catch (err) {
        log.error(`legacy media ${m.filename}`, err);
      }
    }
  } catch (err) {
    log.error("legacy media", err);
  }
}
