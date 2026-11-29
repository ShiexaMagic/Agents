import type { ServerProps } from "payload";

/** "N new" banner shown above inbox list views. */
async function Banner({ payload, i18n, collection, where, ka, en }: ServerProps & { collection: "orders" | "enrollment-requests" | "contact-messages"; where: Record<string, unknown>; ka: string; en: string }) {
  const { totalDocs } = await payload.count({ collection, where: where as never });
  const text = (i18n?.language === "en" ? en : ka).replace("{n}", String(totalDocs));
  return (
    <p className={`haraki-newcount${totalDocs > 0 ? " is-active" : ""}`} role="status">
      {text}
    </p>
  );
}

export const OrdersNewCount = (props: ServerProps) => (
  <Banner {...props} collection="orders" where={{ status: { equals: "new" } }} ka="ახალი შეკვეთები: {n}" en="New orders: {n}" />
);
export const EnrollmentNewCount = (props: ServerProps) => (
  <Banner {...props} collection="enrollment-requests" where={{ handled: { equals: false } }} ka="დაუმუშავებელი განაცხადები: {n}" en="Unhandled requests: {n}" />
);
export const ContactNewCount = (props: ServerProps) => (
  <Banner {...props} collection="contact-messages" where={{ handled: { equals: false } }} ka="დაუმუშავებელი შეტყობინებები: {n}" en="Unhandled messages: {n}" />
);
