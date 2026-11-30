import type { GlobalConfig } from "payload";
import { anyone, groups, l, loggedIn, revalidateGlobal, seedField } from "../shared";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: l("საიტის პარამეტრები", "Site settings"),
  admin: {
    group: groups.settings,
    description: l("კონტაქტი, სოციალური ქსელები, სალაროს საათები, რუკა, ბილეთები და მაღაზიის პარამეტრები.", "Contact details, socials, hours, map, tickets and shop settings."),
  },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: l("კონტაქტი", "Contact"),
          fields: [
            { name: "address", type: "text", label: l("მისამართი", "Address"), localized: true, required: true },
            {
              type: "row",
              fields: [
                { name: "phone", type: "text", label: l("ტელეფონი", "Phone"), required: true, admin: { placeholder: "+995 32 200 00 00" } },
                { name: "email", type: "email", label: l("ელფოსტა (საიტზე)", "Public email"), required: true },
              ],
            },
            {
              name: "notificationEmail",
              type: "email",
              label: l("შეტყობინებების ელფოსტა", "Notification email"),
              admin: {
                description: l(
                  "ამ მისამართზე მოვა წერილი ახალ შეკვეთაზე, განაცხადზე ან შეტყობინებაზე (თუ ელფოსტის გაგზავნა ჩართულია). ცარიელი = საიტის ელფოსტა.",
                  "New orders, enrollments and messages are emailed here (when email sending is configured). Empty = public email.",
                ),
              },
            },
            {
              name: "boxOffice",
              type: "array",
              label: l("სალაროს სამუშაო საათები", "Box office hours"),
              labels: { singular: l("რიგი", "Row"), plural: l("რიგები", "Rows") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "days", type: "text", label: l("დღეები", "Days"), required: true, localized: true, admin: { placeholder: "სამშაბათი – პარასკევი" } },
                    { name: "hours", type: "text", label: l("საათები", "Hours"), required: true, localized: true, admin: { placeholder: "12:00 – 19:00" } },
                  ],
                },
              ],
            },
            { name: "boxOfficeNote", type: "text", label: l("შენიშვნა საათებზე", "Hours note"), localized: true },
            {
              name: "social",
              type: "array",
              label: l("სოციალური ქსელები", "Social links"),
              labels: { singular: l("ქსელი", "Network"), plural: l("ქსელები", "Networks") },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "network",
                      type: "select",
                      label: l("ქსელი", "Network"),
                      required: true,
                      options: ["facebook", "instagram", "youtube", "tiktok"].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })),
                    },
                    { name: "url", type: "text", label: l("ბმული", "Link"), required: true },
                  ],
                },
              ],
            },
            {
              name: "map",
              type: "group",
              label: l("რუკის წერტილი", "Map pin"),
              admin: { description: l("კოორდინატები Google Maps-იდან: მარჯვენა ღილაკი ადგილზე → პირველი რიცხვი განედია, მეორე გრძედი.", "Coordinates from Google Maps (right-click the place).") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "lat", type: "number", label: l("განედი", "Latitude"), required: true },
                    { name: "lng", type: "number", label: l("გრძედი", "Longitude"), required: true },
                    { name: "zoom", type: "number", label: l("მასშტაბი", "Zoom"), defaultValue: 17, min: 3, max: 19 },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: l("ბილეთები და ზოლი", "Tickets & notice"),
          fields: [
            {
              name: "ticketsUrl",
              type: "text",
              label: l("ყველა ბილეთის ბმული", "All tickets link"),
              required: true,
              admin: { description: l("biletebi.ge-ზე ჰარაკის გვერდი — გამოიყენება, თუ სპექტაკლს საკუთარი ბმული არ აქვს.", "Haraki page on biletebi.ge.") },
            },
            {
              name: "showNotice",
              type: "checkbox",
              label: l("გვერდის თავში შეტყობინების ზოლის ჩვენება", "Show notice bar at the top"),
            },
            {
              name: "noticeText",
              type: "text",
              label: l("ზოლის ტექსტი", "Notice text"),
              localized: true,
              admin: { condition: (data) => Boolean(data?.showNotice) },
            },
          ],
        },
        {
          label: l("მაღაზია", "Shop"),
          fields: [
            {
              type: "row",
              fields: [
                { name: "courierFee", type: "number", label: l("კურიერის ფასი (₾)", "Courier fee (₾)"), required: true, min: 0, defaultValue: 7 },
                {
                  name: "freeCourierFrom",
                  type: "number",
                  label: l("უფასო მიწოდება ამ თანხიდან (₾)", "Free delivery from (₾)"),
                  min: 0,
                  defaultValue: 100,
                  admin: { description: l("0 = არასდროს.", "0 = never.") },
                },
                { name: "maxQuantityPerItem", type: "number", label: l("მაქს. რაოდენობა ერთ ნივთზე", "Max quantity per item"), min: 1, defaultValue: 10 },
              ],
            },
            { name: "pickupInfo", type: "textarea", label: l("გატანის ინფორმაცია", "Pickup info"), localized: true },
            { name: "courierInfo", type: "textarea", label: l("კურიერის ინფორმაცია", "Courier info"), localized: true },
            {
              name: "bank",
              type: "group",
              label: l("საბანკო რეკვიზიტები (გადარიცხვისთვის)", "Bank details (for transfers)"),
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "recipient", type: "text", label: l("მიმღები", "Recipient") },
                    { name: "bankName", type: "text", label: l("ბანკი", "Bank"), localized: true },
                    { name: "iban", type: "text", label: "IBAN" },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    seedField,
  ],
};
