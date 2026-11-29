import type { CollectionConfig } from "payload";
import { siteUrl } from "@/lib/site-url";
import { anyone, contentHooks, groups, l, loggedIn, slugField, sortableNote } from "../shared";

export const Performances: CollectionConfig = {
  slug: "performances",
  labels: { singular: l("სპექტაკლი", "Performance"), plural: l("სპექტაკლები", "Performances") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "title",
    defaultColumns: ["title", "status", "premiereDate", "ticketUrl"],
    listSearchableFields: ["title"],
    description: l(
      `რეპერტუარი და არქივი. ${sortableNote.ka} „დამალული“ სტატუსის სპექტაკლი საიტზე არ ჩანს.`,
      `Repertoire and archive. ${sortableNote.en} "Hidden" performances are not shown on the site.`,
    ),
    preview: (doc, { locale }) => (doc?.slug ? `${siteUrl}/${locale || "ka"}/performances/${doc.slug}` : null),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: l("ძირითადი", "Main"),
          fields: [
            { name: "title", type: "text", label: l("სათაური", "Title"), required: true, localized: true },
            {
              name: "summary",
              type: "textarea",
              label: l("მოკლე აღწერა", "Short description"),
              localized: true,
              admin: { description: l("1–2 წინადადება ბარათისთვის და გვერდის თავისთვის.", "1–2 sentences for cards and the page header.") },
            },
            {
              name: "description",
              type: "richText",
              label: l("სრული აღწერა", "Full description"),
              localized: true,
              admin: { description: l("ჩანს სპექტაკლის გვერდზე. შეიძლება ცარიელი დარჩეს.", "Shown on the performance page. Optional.") },
            },
            {
              name: "cover",
              type: "upload",
              relationTo: "media",
              label: l("მთავარი ფოტო", "Cover image"),
              required: true,
            },
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: l("დამატებითი ფოტოები", "More photos"),
            },
          ],
        },
        {
          label: l("ინფორმაცია და ბილეთები", "Details & tickets"),
          fields: [
            {
              type: "row",
              fields: [
                { name: "textBy", type: "text", label: l("ავტორი / ტექსტი", "Author / text by"), localized: true },
                { name: "director", type: "text", label: l("რეჟისორი", "Director"), localized: true },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "durationMinutes", type: "number", label: l("ხანგრძლივობა (წუთი)", "Duration (minutes)"), min: 1 },
                {
                  name: "intermissions",
                  type: "number",
                  label: l("ანტრაქტების რაოდენობა", "Intermissions"),
                  min: 0,
                  admin: { description: l("0 = ანტრაქტის გარეშე. ცარიელი = არ ჩანს.", "0 = no intermission. Empty = not shown.") },
                },
                { name: "ageRating", type: "text", label: l("ასაკობრივი ცენზი", "Age rating"), admin: { placeholder: "18+" } },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "priceLabel",
                  type: "text",
                  label: l("ფასი (ტექსტი)", "Price label"),
                  localized: true,
                  admin: { placeholder: "30 ₾-დან", description: l("მაგ.: „39 ₾“ ან „30 ₾-დან“.", "e.g. “39 ₾” or “from 30 ₾”.") },
                },
                { name: "premiereDate", type: "date", label: l("პრემიერის თარიღი", "Premiere date"), admin: { date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
                {
                  name: "premiereYearOnly",
                  type: "checkbox",
                  label: l("პრემიერიდან მხოლოდ წელი ჩანდეს", "Show only the premiere year"),
                },
              ],
            },
            {
              name: "ticketUrl",
              type: "text",
              label: l("ბილეთების ბმული (biletebi.ge)", "Ticket link (biletebi.ge)"),
              admin: { placeholder: "https://biletebi.ge/…" },
            },
            {
              name: "showDates",
              type: "array",
              label: l("ჩვენების თარიღები", "Show dates"),
              labels: { singular: l("თარიღი", "Date"), plural: l("თარიღები", "Dates") },
              admin: {
                description: l(
                  "არასავალდებულო. თუ თარიღებს დაამატებთ, საიტზე გამოჩნდება ზუსტი თარიღები „თარიღები biletebi.ge-ზე“-ს ნაცვლად. ჩავლილი თარიღები ავტომატურად იმალება.",
                  "Optional. When present, the site shows these dates instead of “dates on biletebi.ge”. Past dates hide automatically.",
                ),
              },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "date",
                      type: "date",
                      label: l("თარიღი და დრო", "Date & time"),
                      required: true,
                      timezone: true,
                      admin: { date: { pickerAppearance: "dayAndTime", timeIntervals: 15, displayFormat: "dd.MM.yyyy HH:mm" } },
                    },
                    {
                      name: "ticketUrl",
                      type: "text",
                      label: l("ბილეთის ბმული ამ თარიღზე", "Ticket link for this date"),
                      admin: { description: l("ცარიელი = სპექტაკლის საერთო ბმული.", "Empty = the performance's ticket link.") },
                    },
                  ],
                },
              ],
            },
            { name: "soldOut", type: "checkbox", label: l("ბილეთები გაყიდულია", "Sold out") },
          ],
        },
        {
          label: l("შემოქმედებითი ჯგუფი", "Cast & team"),
          fields: [
            {
              name: "credits",
              type: "array",
              label: l("მსახიობები და შემოქმედებითი ჯგუფი", "Cast & creative team"),
              labels: { singular: l("ჩანაწერი", "Entry"), plural: l("ჩანაწერები", "Entries") },
              admin: { description: l("მაგ.: როლი „სცენოგრაფია“ — სახელი „თამარ ნადირაძე“.", "e.g. role “Set design” — name “Tamar Nadiradze”.") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "role", type: "text", label: l("როლი / ფუნქცია", "Role"), required: true, localized: true },
                    { name: "name", type: "text", label: l("სახელი", "Name"), required: true, localized: true },
                  ],
                },
              ],
            },
            {
              name: "notes",
              type: "array",
              label: l("სასარგებლო ინფორმაცია", "Good to know"),
              labels: { singular: l("პუნქტი", "Note"), plural: l("პუნქტები", "Notes") },
              admin: { description: l("მაგ.: „დაგვიანებით მოსული მაყურებელი არ დაიშვება“, ჯილდოები, ფესტივალები.", "e.g. latecomers policy, awards, festivals.") },
              fields: [{ name: "text", type: "text", label: l("ტექსტი", "Text"), required: true, localized: true }],
            },
          ],
        },
      ],
    },
    slugField("title"),
    {
      name: "status",
      type: "select",
      label: l("სტატუსი", "Status"),
      required: true,
      defaultValue: "repertoire",
      admin: { position: "sidebar" },
      options: [
        { value: "repertoire", label: l("რეპერტუარშია", "In repertoire") },
        { value: "archive", label: l("არქივი", "Archive") },
        { value: "hidden", label: l("დამალული", "Hidden") },
      ],
    },
  ],
};
