import type { CollectionConfig } from "payload";
import { siteUrl } from "@/lib/site-url";
import { anyone, contentHooks, groups, l, loggedIn, requiredUnlessSeeding, seedField, slugField, sortableNote } from "../shared";

export const Products: CollectionConfig = {
  slug: "products",
  labels: { singular: l("პროდუქტი", "Product"), plural: l("პროდუქტები", "Products") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.shop,
    useAsTitle: "title",
    defaultColumns: ["title", "category", "price", "stock", "active"],
    description: l(`წიგნები და აფიშები მაღაზიაში. ${sortableNote.ka}`, `Books and posters in the shop. ${sortableNote.en}`),
    preview: (doc, { locale }) => (doc?.slug ? `${siteUrl}/${locale || "ka"}/shop/${doc.slug}` : null),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", label: l("სახელწოდება", "Title"), required: true, localized: true },
    {
      type: "row",
      fields: [
        {
          name: "category",
          type: "select",
          label: l("კატეგორია", "Category"),
          required: true,
          defaultValue: "books",
          options: [
            { value: "books", label: l("წიგნი", "Book") },
            { value: "posters", label: l("აფიშა", "Poster") },
          ],
        },
        { name: "creator", type: "text", label: l("ავტორი / დიზაინერი", "Author / designer"), localized: true },
      ],
    },
    {
      name: "images",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      validate: requiredUnlessSeeding as never,
      label: l("ფოტოები", "Images"),
      admin: { description: l("პირველი ფოტო მთავარია (ყდა).", "The first image is the main one (cover).") },
    },
    {
      name: "description",
      type: "textarea",
      label: l("აღწერა", "Description"),
      localized: true,
      admin: { description: l("აბზაცები გამოყავით ცარიელი ხაზით.", "Separate paragraphs with an empty line.") },
    },
    { name: "format", type: "text", label: l("ზომა / ფორმატი", "Size / format"), localized: true, admin: { placeholder: "A2 (420 × 594 მმ)" } },
    {
      type: "row",
      fields: [
        {
          name: "price",
          type: "number",
          label: l("ფასი (₾)", "Price (₾)"),
          required: true,
          min: 0,
          admin: { step: 0.5, description: l("შეკვეთისას მხოლოდ ეს ფასი გამოიყენება.", "The only price used for orders.") },
        },
        {
          name: "stock",
          type: "number",
          label: l("მარაგი (ცალი)", "Stock (units)"),
          required: true,
          min: 0,
          defaultValue: 0,
          admin: { description: l("0 = ამოიწურა. შეკვეთისას ავტომატურად მცირდება.", "0 = sold out. Decreases automatically with orders.") },
        },
      ],
    },
    slugField("title"),
    {
      name: "active",
      type: "checkbox",
      label: l("ჩანს მაღაზიაში", "Visible in shop"),
      defaultValue: true,
      admin: { position: "sidebar" },
    },
    seedField,
  ],
};
