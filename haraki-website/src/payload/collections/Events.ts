import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn, sortableNote } from "../shared";

export const Events: CollectionConfig = {
  slug: "events",
  labels: { singular: l("ღონისძიება", "Event"), plural: l("სხვა ღონისძიებები", "Other events") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "title",
    defaultColumns: ["title", "text", "active"],
    description: l(`ზოლი „ასევე ჰარაკიში“ (OPUS, კითხვის საღამოები…). ${sortableNote.ka}`, `The “Also at Haraki” strip. ${sortableNote.en}`),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", label: l("სახელწოდება", "Title"), required: true, localized: true },
    { name: "text", type: "text", label: l("მოკლე ტექსტი", "Short text"), localized: true },
    { name: "active", type: "checkbox", label: l("ჩანს საიტზე", "Visible on site"), defaultValue: true, admin: { position: "sidebar" } },
  ],
};
