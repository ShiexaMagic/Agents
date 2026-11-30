/**
 * CONTENT IMPORT ("seed") — runs on every deploy (see package.json "build") and locally with `npm run seed`.
 *
 * Upgrade-safe:
 *  - creates missing items; items deleted in the admin are not re-created;
 *  - refreshes an imported item only if nobody edited it in the admin since it was imported;
 *  - never touches items created by people.
 * One failing item or image never stops the rest: errors are printed as "[seed] ERROR …" and summarised
 * at the end. The process exits 0 so a content problem never blocks a deploy — check the build log.
 */
import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import { ensureAdmin } from "./create-admin";
import { courses } from "./data/courses";
import { events } from "./data/events";
import { photos, videos } from "./data/gallery";
import { aboutPage, eventsPage, homePage, schoolPage, seo, siteSettings } from "./data/globals";
import { performances } from "./data/performances";
import { products } from "./data/products";
import { team } from "./data/team";
import { cleanupLegacy, cleanupLegacyMedia } from "./legacy";
import { Images, Registry, SeedLog, richText, upsert, upsertGlobal } from "./lib";

const log = new SeedLog();

/** Runs one import step; an exception is logged and the next step continues. */
async function step(name: string, fn: () => Promise<void>) {
  try {
    await fn();
  } catch (err) {
    log.error(name, err);
  }
}

async function main(payload: Payload) {
  const registry = new Registry();
  await registry.load(payload);
  const images = new Images(payload, log, registry);
  const ctx = { payload, log, registry, imagesEnabled: images.enabled };
  // One-time: adopt or remove documents written by the first (pre-marker) importer.
  await step("legacy", () => cleanupLegacy(ctx));

  const each = async <T,>(collection: string, items: T[], key: (x: T) => string, fn: (x: T) => Promise<void>) => {
    for (const item of items) {
      try {
        await fn(item);
      } catch (err) {
        log.error(`${collection} ${key(item)}`, err);
      }
    }
  };

  await step("team-members", () =>
    each("team-members", team, (m) => m.key, (m) =>
      upsert(ctx, "team-members", m.key, { name: m.name, role: m.role, group: m.groups }),
    ),
  );

  await step("performances", () =>
    each("performances", performances, (p) => p.slug, (p) =>
      upsert(
        ctx,
        "performances",
        p.slug,
        {
          title: p.title,
          slug: p.slug,
          status: p.status,
          cycle: p.cycle,
          summary: p.summary,
          description: p.description ? { ka: richText(p.description.ka), en: richText(p.description.en) } : undefined,
          textBy: p.textBy,
          director: p.director,
          durationMinutes: p.durationMinutes,
          intermissions: p.intermissions,
          ageRating: p.ageRating,
          premiereDate: p.premiere ? `${p.premiere}T12:00:00.000Z` : undefined,
          premiereYearOnly: Boolean(p.premiereYearOnly),
          supporters: p.supporters,
          ticketUrl: p.ticketUrl,
          credits: p.credits.map((c) => ({ role: c.role, name: c.name })),
          notes: (p.notes ?? []).map((text) => ({ text })),
          showDates: p.dates.map((d) => ({
            date: new Date(d.date).toISOString(),
            date_tz: "Asia/Tbilisi",
            timeUnknown: Boolean(d.timeUnknown),
            note: d.note,
            ticketUrl: d.ticketUrl,
          })),
        },
        async () => {
          const cover = await images.get(`performances/${p.slug}.svg`, { ka: `„${p.title.ka}“ — დროებითი სურათი`, en: `“${p.title.en}” — placeholder image` });
          return { fields: cover ? { cover } : {}, complete: Boolean(cover) };
        },
      ),
    ),
  );

  await step("events", () =>
    each("events", events, (e) => e.key, (e) =>
      upsert(ctx, "events", e.key, {
        title: e.title,
        text: e.text,
        series: e.series,
        date: e.day ? new Date(`${e.day}T${e.time ?? "12:00"}:00+04:00`).toISOString() : undefined,
        date_tz: e.day ? "Asia/Tbilisi" : undefined,
        timeUnknown: Boolean(e.day && !e.time),
        dateNote: e.dateNote,
        price: e.price,
        ticketUrl: e.ticketUrl,
        link: e.link,
        active: true,
      }),
    ),
  );

  await step("courses", async () => {
    const teachers = await payload.find({ collection: "team-members", where: { "seed.key": { like: "team-members:" } }, limit: 200, depth: 0 });
    const idOf = (key: string) => teachers.docs.find((d) => (d as { seed?: { key?: string } }).seed?.key === `team-members:${key}`)?.id;
    await each("courses", courses, (c) => c.slug, (c) =>
      upsert(ctx, "courses", c.slug, {
        name: c.name,
        slug: c.slug,
        schedule: c.schedule,
        teacher: idOf(c.teacherKey),
        description: c.description,
        enrollmentOpen: false,
      }),
    );
  });

  await step("products", () =>
    each("products", products, (p) => p.slug, (p) =>
      upsert(
        ctx,
        "products",
        p.slug,
        { title: p.title, slug: p.slug, category: p.category, creator: p.creator, description: p.description, price: p.price, stock: p.stock, active: true },
        async () => {
          const img = await images.get(p.image.file, p.image.alt);
          return { fields: img ? { images: [img] } : {}, complete: Boolean(img) };
        },
      ),
    ),
  );

  await step("gallery", async () => {
    if (!images.enabled) return log.info("gallery photos skipped (no image storage)");
    await each("gallery-photos", photos, (p) => p.key, async (p) => {
      const image = await images.get(p.file, p.caption);
      if (!image) return; // the error is already logged; a gallery photo makes no sense without its image
      await upsert(ctx, "gallery-photos", p.key, { image, caption: p.caption });
    });
    await each("videos", videos, (v) => v.key, (v) =>
      upsert(ctx, "videos", v.key, { title: v.title, youtube: v.youtubeId }, async () => {
        const poster = await images.get(v.poster, v.title);
        return { fields: poster ? { poster } : {}, complete: Boolean(poster) };
      }),
    );
  });

  await step("global site-settings", () => upsertGlobal(ctx, "site-settings", siteSettings));
  await step("global seo", () => upsertGlobal(ctx, "seo", seo));
  await step("global home-page", () => upsertGlobal(ctx, "home-page", homePage));
  await step("global about-page", () =>
    upsertGlobal(ctx, "about-page", {
      ...aboutPage,
      tours: aboutPage.tours.map((text) => ({ text })),
      awards: aboutPage.awards.map((text) => ({ text })),
    }),
  );
  await step("global school-page", () => upsertGlobal(ctx, "school-page", schoolPage));
  await step("global events-page", () => upsertGlobal(ctx, "events-page", eventsPage));

  await step("legacy media", () => cleanupLegacyMedia(ctx));
  await step("registry", () => registry.save(payload));
}

const payload = await getPayload({ config });
// The admin user comes first, so a content problem can never block logging in.
await ensureAdmin(payload).catch((err) => console.error(`[admin] ERROR ${err instanceof Error ? err.message : err}`));
try {
  await main(payload);
} catch (err) {
  log.error("seed", err);
}
console.log(
  `[seed] summary: ${log.created} created, ${log.updated} updated, ${log.unchanged} unchanged, ${log.kept} kept (edited in the admin), ${log.errors.length} error(s)`,
);
if (log.errors.length) {
  console.error(`\n[seed] ✗✗✗ ${log.errors.length} ERROR(S) — the site may be missing content ✗✗✗`);
  for (const e of log.errors) console.error(`[seed]   - ${e}`);
} else {
  console.log("[seed] done ✓");
}
process.exit(0);
