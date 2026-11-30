import type { CollectionConfig } from "payload";
import { anyone, contentHooks, groups, l, loggedIn, seedField, slugField, sortableNote } from "../shared";

export const Courses: CollectionConfig = {
  slug: "courses",
  labels: { singular: l("კურსი", "Course"), plural: l("სკოლის კურსები", "School courses") },
  orderable: true,
  defaultSort: "_order",
  admin: {
    group: groups.content,
    useAsTitle: "name",
    defaultColumns: ["name", "ageGroup", "price", "enrollmentOpen"],
    description: l(`თეატრალური სკოლის კურსები. ${sortableNote.ka}`, `Theatre school courses. ${sortableNote.en}`),
  },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", label: l("კურსის სახელი", "Course name"), required: true, localized: true },
    {
      type: "row",
      fields: [
        { name: "ageGroup", type: "text", label: l("ასაკობრივი ჯგუფი", "Age group"), localized: true, admin: { placeholder: "6–9 წელი" } },
        { name: "schedule", type: "text", label: l("განრიგი", "Schedule"), localized: true, admin: { placeholder: "შაბათი, კვირა · 11:00–12:30" } },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "teacher",
          type: "relationship",
          relationTo: "team-members",
          label: l("პედაგოგი", "Teacher"),
          admin: { description: l("აირჩიეთ „გუნდიდან“.", "Pick from the Team list.") },
        },
        { name: "price", type: "number", label: l("ფასი თვეში (₾)", "Monthly price (₾)"), min: 0 },
      ],
    },
    { name: "description", type: "textarea", label: l("აღწერა", "Description"), localized: true },
    { name: "image", type: "upload", relationTo: "media", label: l("ფოტო", "Image") },
    slugField("name"),
    {
      name: "enrollmentOpen",
      type: "checkbox",
      label: l("რეგისტრაცია ღიაა", "Enrollment open"),
      defaultValue: true,
      admin: { position: "sidebar", description: l("გამორთვისას კურსი არ ჩანს სარეგისტრაციო ფორმაში.", "When off, the course is not offered in the enrollment form.") },
    },
    seedField,
  ],
};
