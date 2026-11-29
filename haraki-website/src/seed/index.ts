/**
 * SEED — fills a fresh database with the current website content.
 *   npm run seed
 * Idempotent: each collection/global is only filled when it is still empty, images are reused
 * by file name, and the admin user is only created when it does not exist yet.
 * Content marked PLACEHOLDER (courses, products, photos, phone, hours) must be replaced in the admin.
 */
import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import { en as dictEn } from "../i18n/dictionaries/en";
import { ka as dictKa } from "../i18n/dictionaries/ka";
import { ensureAdmin } from "./create-admin";
import { courses } from "./data/courses";
import { venueEvents } from "./data/events";
import { photos, videos } from "./data/gallery";
import { aboutPage, contactPage, galleryPage, home, performancesPage, schoolPage } from "./data/pages";
import { performances } from "./data/performances";
import { products } from "./data/products";
import { shopPage, shopSettings } from "./data/shop";
import { contact, site } from "./data/site";
import { actors, founders, guestDirectors, teachers } from "./data/team";
import type { Localized } from "./data/types";
import { createBilingual, isEmpty, loc, richText, updateGlobalBilingual, uploadImage } from "./lib";

const log = (msg: string) => console.log(`[seed] ${msg}`);

async function seedPerformances(payload: Payload) {
  if (!(await isEmpty(payload, "performances"))) return log("performances: already filled — skipped");
  for (const p of performances) {
    const credits = [...p.credits];
    const take = (roles: string[]) => {
      const i = credits.findIndex((c) => roles.includes(c.role.en));
      return i >= 0 ? credits.splice(i, 1)[0].name : undefined;
    };
    const textBy = take(["Text", "Author"]);
    const director = take(["Director"]);
    const note = p.durationNote?.en ?? "";
    const intermissions = /no intermission/.test(note) ? 0 : /two/.test(note) ? 2 : /one/.test(note) ? 1 : undefined;
    const priceLabel =
      typeof p.price === "number"
        ? p.priceFrom
          ? loc(`${p.price} ₾-დან`, `from ${p.price} ₾`)
          : loc(`${p.price} ₾`, `${p.price} ₾`)
        : undefined;
    const yearOnly = p.premiere ? /^\d{4}$/.test(p.premiere) : false;
    const cover = await uploadImage(payload, p.image.src, p.image.alt);
    await createBilingual(payload, "performances", {
      title: p.title,
      slug: p.slug,
      status: p.status,
      summary: p.summary,
      description: p.description ? { ka: richText(p.description.ka), en: richText(p.description.en) } : undefined,
      cover,
      textBy,
      director,
      durationMinutes: p.durationMinutes,
      intermissions,
      ageRating: p.ageRating,
      priceLabel,
      premiereDate: p.premiere ? `${yearOnly ? `${p.premiere}-01-01` : p.premiere}T12:00:00.000Z` : undefined,
      premiereYearOnly: yearOnly,
      ticketUrl: p.ticketUrl,
      credits: credits.map((c) => ({ role: c.role, name: c.name })),
      notes: (p.notes ?? []).map((text) => ({ text })),
    });
  }
  log(`performances: ${performances.length} created`);
}

async function seedEvents(payload: Payload) {
  if (!(await isEmpty(payload, "events"))) return log("events: skipped");
  for (const e of venueEvents) await createBilingual(payload, "events", { title: e.title, text: e.text, active: true });
  log(`events: ${venueEvents.length} created`);
}

async function seedTeam(payload: Payload) {
  if (!(await isEmpty(payload, "team-members"))) return log("team: skipped");
  const groups = [
    ["founders", founders],
    ["ensemble", actors],
    ["guest-directors", guestDirectors],
    ["teachers", teachers],
  ] as const;
  for (const [group, members] of groups) {
    for (const m of members) {
      const photo = await uploadImage(payload, m.photo.src, m.photo.alt);
      await createBilingual(payload, "team-members", { name: m.name, role: m.role, group, photo, bio: m.bio });
    }
  }
  log("team: created");
}

async function seedCourses(payload: Payload) {
  if (!(await isEmpty(payload, "courses"))) return log("courses: skipped");
  const teacherDocs = await payload.find({ collection: "team-members", where: { group: { equals: "teachers" } }, limit: 10, depth: 0 });
  let i = 0;
  for (const c of courses) {
    const image = await uploadImage(payload, c.image.src, c.image.alt);
    const teacher = teacherDocs.docs.length ? teacherDocs.docs[i++ % teacherDocs.docs.length].id : undefined;
    await createBilingual(payload, "courses", {
      name: c.name,
      slug: c.slug,
      ageGroup: c.ageGroup,
      schedule: c.schedule,
      teacher,
      price: c.priceMonthly,
      description: c.description,
      image,
      enrollmentOpen: true,
    });
  }
  log(`courses: ${courses.length} created (PLACEHOLDER)`);
}

async function seedProducts(payload: Payload) {
  if (!(await isEmpty(payload, "products"))) return log("products: skipped");
  for (const p of products) {
    const images = [];
    for (const im of p.images) images.push(await uploadImage(payload, im.src, im.alt));
    await createBilingual(payload, "products", {
      title: p.title,
      slug: p.slug,
      category: p.category,
      creator: p.creator,
      images,
      description: { ka: p.description.ka.join("\n\n"), en: p.description.en.join("\n\n") },
      format: p.format,
      price: p.price,
      stock: p.stock,
      active: true,
    });
  }
  log(`products: ${products.length} created (PLACEHOLDER)`);
}

async function seedGallery(payload: Payload) {
  if (await isEmpty(payload, "gallery-photos")) {
    for (const p of photos) {
      const image = await uploadImage(payload, p.src, p.alt);
      await createBilingual(payload, "gallery-photos", { image, caption: p.caption });
    }
    log(`gallery photos: ${photos.length} created (PLACEHOLDER)`);
  }
  if (await isEmpty(payload, "videos")) {
    for (const v of videos) {
      const poster = await uploadImage(payload, v.poster.replace(/^\//, "/"), v.title);
      await createBilingual(payload, "videos", { title: v.title, youtube: v.youtubeId, poster });
    }
    log(`videos: ${videos.length} created (PLACEHOLDER)`);
  }
}

const pageMeta = (p: { meta: { title: Localized; description: Localized }; intro: Localized }) => ({
  title: p.meta.title,
  description: p.meta.description,
  intro: p.intro,
});

async function seedGlobals(payload: Payload) {
  const settings = await payload.findGlobal({ slug: "site-settings", depth: 0 });
  if (!settings.phone) {
    await updateGlobalBilingual(payload, "site-settings", {
      address: contact.address,
      phone: contact.phone,
      email: contact.email,
      notificationEmail: contact.email,
      boxOffice: contact.boxOffice.map((r) => ({ days: r.days, hours: typeof r.hours === "string" ? loc(r.hours, r.hours) : r.hours })),
      boxOfficeNote: contact.boxOfficeNote,
      social: contact.social.map((s) => ({ network: s.network, url: s.url })),
      map: contact.map,
      ticketsUrl: site.ticketsUrl,
      showNotice: site.showPlaceholderNotice,
      noticeText: loc(dictKa.placeholderNotice, dictEn.placeholderNotice),
      courierFee: shopSettings.courierFee,
      freeCourierFrom: shopSettings.freeCourierFrom,
      maxQuantityPerItem: shopSettings.maxQuantityPerItem,
      pickupInfo: shopSettings.pickupInfo,
      courierInfo: shopSettings.courierInfo,
      bank: { recipient: shopSettings.bankTransfer.recipient, bankName: shopSettings.bankTransfer.bank, iban: shopSettings.bankTransfer.iban },
    });
    log("site settings: filled");
  }

  const seo = await payload.findGlobal({ slug: "seo", depth: 0 });
  if (!seo.siteName) {
    await updateGlobalBilingual(payload, "seo", {
      siteName: site.fullName,
      tagline: site.tagline,
      siteDescription: site.description,
      performances: pageMeta(performancesPage),
      gallery: pageMeta(galleryPage),
      contact: pageMeta(contactPage),
      shop: pageMeta(shopPage),
    });
    log("SEO & page titles: filled");
  }

  const homeDoc = await payload.findGlobal({ slug: "home-page", depth: 0 });
  if (!homeDoc.hero?.title) {
    await updateGlobalBilingual(payload, "home-page", {
      hero: home.hero,
      sections: {
        repertoireEyebrow: home.upcoming.eyebrow,
        repertoireTitle: home.upcoming.title,
        principlesLabel: home.quote.author,
        principlesText: home.quote.text,
        stats: home.stats,
      },
      bottom: {
        schoolEyebrow: home.school.eyebrow,
        schoolTitle: home.school.title,
        schoolText: home.school.text,
        schoolCta: home.school.cta,
        ctaTitle: home.cta.title,
        ctaText: home.cta.text,
        ctaPrimary: home.cta.primary,
        ctaSecondary: home.cta.secondary,
      },
      seo: home.meta,
    });
    log("home page: filled");
  }

  const about = await payload.findGlobal({ slug: "about-page", depth: 0 });
  if (!about.intro) {
    await updateGlobalBilingual(payload, "about-page", {
      intro: aboutPage.intro,
      history: loc(aboutPage.history.ka.join("\n\n"), aboutPage.history.en.join("\n\n")),
      milestones: aboutPage.milestones,
      mission: aboutPage.mission,
      seo: aboutPage.meta,
    });
    log("about page: filled");
  }

  const school = await payload.findGlobal({ slug: "school-page", depth: 0 });
  if (!school.intro) {
    await updateGlobalBilingual(payload, "school-page", { intro: schoolPage.intro, seo: schoolPage.meta });
    log("school page: filled");
  }
}

async function main() {
  const payload = await getPayload({ config });
  await ensureAdmin(payload);
  await seedPerformances(payload);
  await seedEvents(payload);
  await seedTeam(payload);
  await seedCourses(payload);
  await seedProducts(payload);
  await seedGallery(payload);
  await seedGlobals(payload);
  log("done ✓");
  process.exit(0);
}

// Top-level await: `payload run` exits as soon as the import resolves.
try {
  await main();
} catch (err) {
  console.error(err);
  process.exit(1);
}
