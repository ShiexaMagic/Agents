import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn } from "../shared";

/** Photos and images. Stored on local disk in development, on Vercel Blob in production. */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: l("ფოტო", "Image"), plural: l("ფოტოები და სურათები", "Images") },
  admin: {
    group: groups.content,
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "updatedAt"],
    description: l(
      "ყველა ატვირთული ფოტო. ფოტოს ატვირთვა შეგიძლიათ პირდაპირ სპექტაკლის, პროდუქტის ან გალერეის ფორმიდანაც.",
      "All uploaded images. You can also upload directly from a performance, product or gallery form.",
    ),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
    focalPoint: true,
    adminThumbnail: "thumbnail",
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 1000 },
      { name: "hero", width: 2000 },
    ],
  },
  fields: [
    {
      name: "credit",
      type: "text",
      label: l("ავტორი / წყარო", "Credit"),
      localized: true,
      admin: { placeholder: "ფოტო: …", description: l("ჩანს პატარა ასოებით ფოტოს ქვეშ.", "Shown in small type under the photo.") },
    },
    {
      name: "alt",
      type: "text",
      label: l("აღწერა (alt ტექსტი)", "Alt text"),
      required: true,
      localized: true,
      admin: {
        description: l(
          "მოკლედ აღწერეთ, რა ჩანს ფოტოზე — ამას კითხულობენ უსინათლო მომხმარებლები და Google.",
          "Describe what is in the photo — read by screen readers and search engines.",
        ),
      },
    },
  ],
};
