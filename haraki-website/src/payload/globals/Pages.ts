import type { Field, GlobalConfig } from "payload";
import { eventSeries } from "../collections/Events";
import { anyone, groups, l, loggedIn, revalidateGlobal, seedField } from "../shared";

const text = (name: string, ka: string, en: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: "text", label: l(ka, en), localized: true, ...extra }) as Field;
const area = (name: string, ka: string, en: string): Field => ({ name, type: "textarea", label: l(ka, en), localized: true });

const seoGroup: Field = {
  name: "seo",
  type: "group",
  label: l("Google / გაზიარება (SEO)", "SEO"),
  admin: { description: l("სათაური და აღწერა, რომელიც ჩანს Google-ში და Facebook-ზე გაზიარებისას.", "Title and description for Google and social sharing.") },
  fields: [text("title", "სათაური", "Title"), area("description", "აღწერა", "Description")],
};

const access = { read: anyone, update: loggedIn };
const hooks = { afterChange: [revalidateGlobal] };

export const HomePage: GlobalConfig = {
  slug: "home-page",
  label: l("მთავარი გვერდი", "Home page"),
  admin: { group: groups.content },
  access,
  hooks,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: l("მთავარი ბლოკი", "Hero"),
          name: "hero",
          fields: [
            text("eyebrow", "ზედა წარწერა", "Eyebrow"),
            text("title", "სათაური", "Title", { required: true }),
            area("text", "ტექსტი", "Text"),
            { type: "row", fields: [text("primaryCta", "პირველი ღილაკი", "Primary button"), text("secondaryCta", "მეორე ღილაკი", "Secondary button")] },
          ],
        },
        {
          label: l("რეპერტუარი და პრინციპები", "Repertoire & principles"),
          name: "sections",
          fields: [
            { type: "row", fields: [text("repertoireEyebrow", "რეპერტუარი — წარწერა", "Repertoire eyebrow"), text("repertoireTitle", "რეპერტუარი — სათაური", "Repertoire title")] },
            text("principlesLabel", "პრინციპები — წარწერა", "Principles label"),
            text("principlesText", "პრინციპები — ტექსტი", "Principles text"),
            {
              name: "stats",
              type: "array",
              label: l("ციფრები", "Figures"),
              admin: { description: l("მხოლოდ დადასტურებული ფაქტები, მაგ. „2019 — დაარსდა“.", "Confirmed facts only.") },
              fields: [{ type: "row", fields: [{ name: "value", type: "text", label: l("ციფრი", "Value"), required: true }, text("label", "წარწერა", "Label", { required: true })] }],
            },
          ],
        },
        {
          label: l("სკოლა და მოწოდება", "School & call to action"),
          name: "bottom",
          fields: [
            text("schoolEyebrow", "სკოლა — წარწერა", "School eyebrow"),
            text("schoolTitle", "სკოლა — სათაური", "School title"),
            area("schoolText", "სკოლა — ტექსტი", "School text"),
            text("schoolCta", "სკოლა — ღილაკი", "School button"),
            text("ctaTitle", "ბოლო ბლოკი — სათაური", "Closing title"),
            area("ctaText", "ბოლო ბლოკი — ტექსტი", "Closing text"),
            { type: "row", fields: [text("ctaPrimary", "ღილაკი „ბილეთები“", "Tickets button"), text("ctaSecondary", "ღილაკი „კონტაქტი“", "Contact button")] },
          ],
        },
        { label: "SEO", fields: [seoGroup] },
      ],
    },
    seedField,
  ],
};

export const AboutPage: GlobalConfig = {
  slug: "about-page",
  label: l("„ჩვენ შესახებ“ გვერდი", "About page"),
  admin: { group: groups.content, description: l("გუნდის წევრები იმართება „გუნდის“ სიიდან.", "Team members are managed in the Team list.") },
  access,
  hooks,
  fields: [
    text("intro", "შესავალი", "Intro"),
    {
      name: "history",
      type: "textarea",
      label: l("ისტორია", "History"),
      localized: true,
      admin: { rows: 10, description: l("აბზაცები გამოყავით ცარიელი ხაზით.", "Separate paragraphs with an empty line.") },
    },
    {
      name: "milestones",
      type: "array",
      label: l("მნიშვნელოვანი თარიღები", "Milestones"),
      fields: [{ type: "row", fields: [{ name: "year", type: "text", label: l("წელი", "Year"), required: true }, text("text", "ტექსტი", "Text", { required: true })] }],
    },
    area("mission", "მისია / პრინციპები", "Mission"),
    {
      name: "tours",
      type: "array",
      label: l("ტურები და ფესტივალები", "Tours & festivals"),
      fields: [text("text", "ტექსტი", "Text", { required: true })],
    },
    {
      name: "awards",
      type: "array",
      label: l("ჯილდოები და აღიარება", "Awards & recognition"),
      fields: [text("text", "ტექსტი", "Text", { required: true })],
    },
    seoGroup,
    seedField,
  ],
};

export const SchoolPage: GlobalConfig = {
  slug: "school-page",
  label: l("სკოლის გვერდი", "School page"),
  admin: { group: groups.content, description: l("კურსები იმართება „სკოლის კურსების“ სიიდან.", "Courses are managed in the School courses list.") },
  access,
  hooks,
  fields: [
    area("intro", "შესავალი", "Intro"),
    {
      name: "applicationsOpen",
      type: "checkbox",
      label: l("მიღება ღიაა (ჩანს სარეგისტრაციო ფორმა)", "Applications open (show the enrollment form)"),
      defaultValue: false,
    },
    {
      name: "applicationsNote",
      type: "textarea",
      label: l("შეტყობინება, როცა მიღება დახურულია", "Message when applications are closed"),
      localized: true,
    },
    seoGroup,
    seedField,
  ],
};

export const EventsPage: GlobalConfig = {
  slug: "events-page",
  label: l("ღონისძიებების გვერდი", "Events page"),
  admin: { group: groups.content, description: l("თავად ღონისძიებები იმართება „ღონისძიებების“ სიიდან.", "Events themselves are managed in the Events list.") },
  access,
  hooks,
  fields: [
    text("title", "სათაური", "Title"),
    area("intro", "შესავალი", "Intro"),
    {
      name: "series",
      type: "array",
      label: l("მუდმივი სერიები", "Regular series"),
      fields: [
        { name: "key", type: "select", label: l("სერია", "Series"), options: eventSeries, required: true },
        text("title", "სახელწოდება", "Title", { required: true }),
        area("text", "აღწერა", "Description"),
        text("price", "ფასი", "Price"),
        { name: "image", type: "upload", relationTo: "media", label: l("ფოტო", "Photo") },
        {
          name: "posters",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          label: l("აფიშები (ახალი — პირველი)", "Posters (newest first)"),
        },
      ],
    },
    seoGroup,
    seedField,
  ],
};

/** Internal: keys of everything the automatic import ever created (so deleted items are not re-created). */
export const SeedState: GlobalConfig = {
  slug: "seed-state",
  label: l("იმპორტის მდგომარეობა", "Import state"),
  admin: { hidden: true },
  access: { read: loggedIn, update: () => false },
  fields: [{ name: "keys", type: "json" }],
};

const pageMeta = (name: string, ka: string, en: string): Field => ({
  name,
  type: "group",
  label: l(ka, en),
  fields: [text("title", "სათაური", "Title"), area("description", "აღწერა (Google)", "Description (Google)"), area("intro", "შესავალი ტექსტი", "Intro text")],
});

export const Seo: GlobalConfig = {
  slug: "seo",
  label: l("SEO და გვერდების სათაურები", "SEO & page titles"),
  admin: { group: groups.settings },
  access,
  hooks,
  fields: [
    text("siteName", "საიტის სრული სახელი", "Site full name", { required: true }),
    text("tagline", "მოკლე აღწერა (სლოგანი)", "Tagline"),
    area("siteDescription", "საიტის აღწერა (Google)", "Site description"),
    {
      name: "ogImage",
      type: "upload",
      relationTo: "media",
      label: l("გაზიარების სურათი", "Share image"),
      admin: { description: l("1200×630 JPG/PNG. ცარიელი = ლოგოს სურათი.", "1200×630. Empty = default logo image.") },
    },
    pageMeta("performances", "სპექტაკლების გვერდი", "Performances page"),
    pageMeta("gallery", "გალერეის გვერდი", "Gallery page"),
    pageMeta("contact", "კონტაქტის გვერდი", "Contact page"),
    pageMeta("shop", "მაღაზიის გვერდი", "Shop page"),
    seedField,
  ],
};
