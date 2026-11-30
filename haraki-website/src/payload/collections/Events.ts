import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn, seedField } from "../shared";

export const eventSeries = [
  { value: "opus", label: l("OPUS — კლასიკური მუსიკა", "OPUS — classical music") },
  { value: "screen-sounds", label: l("Screen Sounds", "Screen Sounds") },
  { value: "projection-24", label: l("კინოკლუბი Projection 24", "Projection 24 film club") },
  { value: "concert", label: l("კონცერტი / სტუმარი", "Concert / guest show") },
  { value: "reading", label: l("კითხვა / პრეზენტაცია", "Reading / presentation") },
  { value: "other", label: l("სხვა", "Other") },
];

export const Events: CollectionConfig = {
  slug: "events",
  labels: { singular: l("ღონისძიება", "Event"), plural: l("ღონისძიებები", "Events") },
  defaultSort: "-date",
  admin: {
    group: groups.content,
    useAsTitle: "title",
    defaultColumns: ["title", "series", "date", "active"],
    description: l(
      "კონცერტები, OPUS, Screen Sounds, კინოკლუბი, კითხვები. მომავალი ღონისძიებები ავტომატურად ჩანს მთავარ გვერდზე და „ღონისძიებების“ გვერდზე, ჩავლილი — არქივში.",
      "Concerts, OPUS, Screen Sounds, film club, readings. Upcoming events appear on the home and Events pages automatically; past ones move to the archive.",
    ),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", label: l("სახელწოდება", "Title"), required: true, localized: true },
    { name: "text", type: "textarea", label: l("აღწერა / პროგრამა", "Description / programme"), localized: true },
    {
      type: "row",
      fields: [
        {
          name: "date",
          type: "date",
          label: l("თარიღი და დრო", "Date & time"),
          timezone: true,
          admin: {
            date: { pickerAppearance: "dayAndTime", timeIntervals: 15, displayFormat: "dd.MM.yyyy HH:mm" },
            description: l("ცარიელი, თუ ზუსტი თარიღი უცნობია.", "Leave empty when the exact date is unknown."),
          },
        },
        { name: "timeUnknown", type: "checkbox", label: l("დრო უცნობია", "Time not announced") },
      ],
    },
    {
      name: "dateNote",
      type: "text",
      label: l("თარიღის შენიშვნა", "Date note"),
      localized: true,
      admin: { placeholder: "28 ოქტ., 4, 11, 18 ნოე.", description: l("მაგ. რამდენიმე თარიღი ან „თარიღი დაზუსტდება“.", "e.g. several dates, or “date TBA”.") },
    },
    {
      type: "row",
      fields: [
        { name: "price", type: "text", label: l("ფასი", "Price"), localized: true, admin: { placeholder: "10 ₾ / სტუდენტებისთვის 5 ₾" } },
        { name: "ticketUrl", type: "text", label: l("ბილეთების ბმული", "Ticket link") },
        { name: "link", type: "text", label: l("დამატებითი ბმული (მაგ. Instagram)", "More info link (e.g. Instagram)") },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: l("ფოტო", "Photo"),
          admin: { description: l("ცარიელი = სერიის ფოტო.", "Empty = the series photo.") },
        },
        { name: "poster", type: "upload", relationTo: "media", label: l("აფიშა", "Poster") },
      ],
    },
    {
      name: "series",
      type: "select",
      label: l("ტიპი / სერია", "Type / series"),
      required: true,
      defaultValue: "concert",
      options: eventSeries,
      admin: { position: "sidebar" },
    },
    { name: "active", type: "checkbox", label: l("ჩანს საიტზე", "Visible on site"), defaultValue: true, admin: { position: "sidebar" } },
    seedField,
  ],
};
