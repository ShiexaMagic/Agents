import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn, seedField, sortableNote } from "../shared";

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  labels: { singular: l("გუნდის წევრი", "Team member"), plural: l("გუნდი", "Team") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "name",
    defaultColumns: ["name", "role", "group"],
    description: l(`„ჩვენ შესახებ“ გვერდის გუნდი. ${sortableNote.ka}`, `Team on the About page. ${sortableNote.en}`),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", label: l("სახელი და გვარი", "Name"), required: true, localized: true },
    { name: "role", type: "text", label: l("როლი", "Role"), required: true, localized: true, admin: { placeholder: "მსახიობი" } },
    {
      name: "group",
      type: "select",
      label: l("ჯგუფი", "Group"),
      required: true,
      hasMany: true,
      defaultValue: ["ensemble"],
      admin: { position: "sidebar", description: l("რომელ სექციებში გამოჩნდეს (შეიძლება რამდენიმე).", "Which sections to show in (can be several).") },
      options: [
        { value: "founders", label: l("დამფუძნებლები", "Founders") },
        { value: "ensemble", label: l("დასი", "Ensemble") },
        { value: "guest-directors", label: l("მოწვეული რეჟისორები", "Guest directors") },
        { value: "creative", label: l("შემოქმედებითი გუნდი", "Creative team") },
        { value: "teachers", label: l("პედაგოგები", "Teachers") },
      ],
    },
    { name: "photo", type: "upload", relationTo: "media", label: l("ფოტო", "Photo") },
    { name: "bio", type: "textarea", label: l("ბიოგრაფია (არასავალდებულო)", "Bio (optional)"), localized: true },
    seedField,
  ],
};
