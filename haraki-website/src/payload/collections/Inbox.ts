import type { CollectionConfig } from "payload";
import { groups, isAdmin, l, loggedIn, nobody } from "../shared";

const handledField = {
  name: "handled",
  type: "checkbox" as const,
  label: l("დამუშავებულია", "Handled"),
  defaultValue: false,
  admin: { position: "sidebar" as const, description: l("მონიშნეთ, როცა უპასუხებთ.", "Tick once answered.") },
};
const ro = { readOnly: true };

export const EnrollmentRequests: CollectionConfig = {
  slug: "enrollment-requests",
  labels: { singular: l("სკოლის განაცხადი", "Enrollment request"), plural: l("სკოლის განაცხადები", "Enrollment requests") },
  defaultSort: "-createdAt",
  admin: {
    group: groups.inbox,
    useAsTitle: "studentName",
    defaultColumns: ["studentName", "courseName", "phone", "handled", "createdAt"],
    description: l("სკოლის სარეგისტრაციო ფორმიდან შემოსული განაცხადები.", "Requests from the school enrollment form."),
    components: { beforeList: ["@/payload/components/NewCount#EnrollmentNewCount"] },
  },
  access: { read: loggedIn, create: nobody, update: loggedIn, delete: isAdmin },
  fields: [
    {
      type: "row",
      fields: [
        { name: "studentName", type: "text", label: l("მოსწავლე", "Student"), required: true, admin: ro },
        { name: "age", type: "number", label: l("ასაკი", "Age"), admin: ro },
        { name: "parentName", type: "text", label: l("მშობელი / მეურვე", "Parent / guardian"), admin: ro },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "phone", type: "text", label: l("ტელეფონი", "Phone"), required: true, admin: ro },
        { name: "email", type: "email", label: l("ელფოსტა", "Email"), required: true, admin: ro },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "courseName", type: "text", label: l("კურსი", "Course"), admin: ro },
        { name: "course", type: "relationship", relationTo: "courses", label: l("კურსის ჩანაწერი", "Course record"), admin: ro },
      ],
    },
    { name: "message", type: "textarea", label: l("შეტყობინება", "Message"), admin: ro },
    { name: "notes", type: "textarea", label: l("შიდა შენიშვნა", "Staff notes") },
    handledField,
  ],
};

export const ContactMessages: CollectionConfig = {
  slug: "contact-messages",
  labels: { singular: l("შეტყობინება", "Message"), plural: l("კონტაქტის შეტყობინებები", "Contact messages") },
  defaultSort: "-createdAt",
  admin: {
    group: groups.inbox,
    useAsTitle: "name",
    defaultColumns: ["name", "subject", "email", "handled", "createdAt"],
    description: l("კონტაქტის ფორმიდან შემოსული წერილები.", "Messages from the contact form."),
    components: { beforeList: ["@/payload/components/NewCount#ContactNewCount"] },
  },
  access: { read: loggedIn, create: nobody, update: loggedIn, delete: isAdmin },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", label: l("სახელი", "Name"), required: true, admin: ro },
        { name: "email", type: "email", label: l("ელფოსტა", "Email"), required: true, admin: ro },
        { name: "phone", type: "text", label: l("ტელეფონი", "Phone"), admin: ro },
      ],
    },
    { name: "subject", type: "text", label: l("თემა", "Subject"), admin: ro },
    { name: "message", type: "textarea", label: l("შეტყობინება", "Message"), required: true, admin: ro },
    { name: "notes", type: "textarea", label: l("შიდა შენიშვნა", "Staff notes") },
    handledField,
  ],
};
