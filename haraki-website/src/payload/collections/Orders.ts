import type { CollectionAfterChangeHook, CollectionConfig } from "payload";
import { fieldNobody, groups, isAdmin, l, loggedIn, nobody, revalidateSite } from "../shared";
import { restoreStock } from "@/lib/shop/stock";

const statusOptions = [
  { value: "new", label: l("ახალი", "New") },
  { value: "paid", label: l("გადახდილი", "Paid") },
  { value: "ready", label: l("მზადაა გასატანად", "Ready for pickup") },
  { value: "shipped", label: l("გაგზავნილი კურიერით", "Shipped") },
  { value: "completed", label: l("დასრულებული", "Completed") },
  { value: "cancelled", label: l("გაუქმებული", "Cancelled") },
];

/** When staff cancel an order whose items were taken from stock, put them back. */
const restoreStockOnCancel: CollectionAfterChangeHook = async ({ doc, previousDoc, req, operation }) => {
  if (operation !== "update") return doc;
  if (doc.status === "cancelled" && previousDoc?.status !== "cancelled" && doc.stockDecremented) {
    await restoreStock(req.payload, doc.items ?? [], req);
    await req.payload.update({
      collection: "orders",
      id: doc.id,
      data: { stockDecremented: false },
      req,
      context: { skipStockHook: true },
    });
    await revalidateSite(req.context);
  }
  return doc;
};

const readOnly = { readOnly: true };
const locked = { update: fieldNobody };

export const Orders: CollectionConfig = {
  slug: "orders",
  labels: { singular: l("შეკვეთა", "Order"), plural: l("შეკვეთები", "Orders") },
  defaultSort: "-createdAt",
  admin: {
    group: groups.shop,
    useAsTitle: "reference",
    defaultColumns: ["reference", "status", "paymentStatus", "total", "customerName", "createdAt"],
    listSearchableFields: ["reference", "customer.name", "customer.phone", "customer.email"],
    description: l(
      "საიტიდან შემოსული შეკვეთები. შეცვალეთ „სტატუსი“ შეკვეთის დამუშავებისას: ახალი → გადახდილი → მზადაა / გაგზავნილი → დასრულებული. ფასების შეცვლა შეუძლებელია.",
      "Orders from the website. Move the status along as you process them. Prices cannot be edited.",
    ),
    components: { beforeList: ["@/payload/components/NewCount#OrdersNewCount"] },
  },
  access: { read: loggedIn, create: nobody, update: loggedIn, delete: isAdmin },
  hooks: { afterChange: [restoreStockOnCancel] },
  fields: [
    { name: "reference", type: "text", label: l("შეკვეთის ნომერი", "Order number"), required: true, unique: true, index: true, admin: readOnly, access: locked },
    {
      type: "row",
      fields: [
        {
          name: "status",
          type: "select",
          label: l("შეკვეთის სტატუსი", "Order status"),
          required: true,
          defaultValue: "new",
          options: statusOptions,
        },
        {
          name: "paymentStatus",
          type: "select",
          label: l("გადახდის სტატუსი", "Payment status"),
          required: true,
          defaultValue: "unpaid",
          admin: { description: l("ნაღდი/გადარიცხვისას „გადახდილად“ მონიშნეთ თანხის მიღების შემდეგ.", "For cash/transfer, mark as paid once the money arrives.") },
          options: [
            { value: "unpaid", label: l("გადასახდელი", "Unpaid") },
            { value: "pending", label: l("ელოდება ბანკს", "Waiting for bank") },
            { value: "paid", label: l("გადახდილი", "Paid") },
            { value: "failed", label: l("გადახდა ვერ შესრულდა", "Failed") },
            { value: "refunded", label: l("თანხა დაბრუნდა", "Refunded") },
          ],
        },
        {
          name: "paymentMethod",
          type: "select",
          label: l("გადახდის მეთოდი", "Payment method"),
          required: true,
          admin: readOnly,
          access: locked,
          options: [
            { value: "cash", label: l("გადახდა ადგილზე", "Pay on pickup/delivery") },
            { value: "bank_transfer", label: l("საბანკო გადარიცხვა", "Bank transfer") },
            { value: "card_bog", label: l("ბარათი (საქართველოს ბანკი)", "Card (Bank of Georgia)") },
          ],
        },
      ],
    },
    {
      name: "customer",
      type: "group",
      label: l("მყიდველი", "Customer"),
      fields: [
        {
          type: "row",
          fields: [
            { name: "name", type: "text", label: l("სახელი", "Name"), required: true },
            { name: "phone", type: "text", label: l("ტელეფონი", "Phone"), required: true },
            { name: "email", type: "email", label: l("ელფოსტა", "Email"), required: true },
          ],
        },
      ],
    },
    {
      name: "delivery",
      type: "group",
      label: l("მიწოდება", "Delivery"),
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "method",
              type: "select",
              label: l("მეთოდი", "Method"),
              required: true,
              options: [
                { value: "pickup", label: l("გატანა თეატრიდან", "Pickup") },
                { value: "courier", label: l("კურიერი (თბილისი)", "Courier (Tbilisi)") },
              ],
            },
            { name: "address", type: "text", label: l("მისამართი", "Address") },
            { name: "district", type: "text", label: l("უბანი / ბინა", "District / apt.") },
          ],
        },
      ],
    },
    {
      name: "items",
      type: "array",
      label: l("შეკვეთილი ნივთები", "Items"),
      access: locked,
      admin: { readOnly: true, description: l("ფასები დაფიქსირდა შეკვეთის მომენტში.", "Prices are fixed at the time of the order.") },
      fields: [
        {
          type: "row",
          fields: [
            { name: "title", type: "text", label: l("ნივთი", "Item") },
            { name: "quantity", type: "number", label: l("რაოდენობა", "Qty") },
            { name: "unitPrice", type: "number", label: l("ფასი (₾)", "Unit price (₾)") },
            { name: "lineTotal", type: "number", label: l("ჯამი (₾)", "Line total (₾)") },
            { name: "product", type: "relationship", relationTo: "products", label: l("პროდუქტი", "Product") },
          ],
        },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "subtotal", type: "number", label: l("ნივთების ჯამი (₾)", "Subtotal (₾)"), admin: readOnly, access: locked },
        { name: "deliveryFee", type: "number", label: l("მიწოდება (₾)", "Delivery (₾)"), admin: readOnly, access: locked },
        { name: "total", type: "number", label: l("სულ (₾)", "Total (₾)"), admin: readOnly, access: locked },
      ],
    },
    { name: "customerNotes", type: "textarea", label: l("მყიდველის შენიშვნა", "Customer notes"), admin: readOnly, access: locked },
    {
      name: "staffNotes",
      type: "textarea",
      label: l("შიდა შენიშვნა", "Staff notes"),
      admin: { description: l("ჩანს მხოლოდ მართვის პანელში.", "Only visible in the admin.") },
    },
    // ---- technical (sidebar) ----
    {
      name: "customerName",
      type: "text",
      label: l("მყიდველი", "Customer"),
      admin: { hidden: true },
      hooks: { beforeChange: [({ siblingData }) => siblingData?.customer?.name] },
    },
    {
      name: "locale",
      type: "select",
      label: l("ენა", "Language"),
      options: [
        { value: "ka", label: "ქართული" },
        { value: "en", label: "English" },
      ],
      admin: { position: "sidebar", readOnly: true },
      access: locked,
    },
    {
      name: "bog",
      type: "group",
      label: l("საქართველოს ბანკი", "Bank of Georgia"),
      admin: { position: "sidebar", condition: (data) => data?.paymentMethod === "card_bog" },
      access: locked,
      fields: [
        { name: "orderId", type: "text", label: l("ბანკის შეკვეთის ID", "BOG order id"), admin: readOnly },
        { name: "status", type: "text", label: l("ბანკის სტატუსი", "BOG status"), admin: readOnly },
        { name: "history", type: "json", label: l("ისტორია", "History"), admin: { readOnly: true, hidden: true } },
      ],
    },
    { name: "stockDecremented", type: "checkbox", admin: { hidden: true }, access: locked },
  ],
};
