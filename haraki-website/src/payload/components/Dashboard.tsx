import type { ServerProps } from "payload";

/**
 * Simple start screen shown above Payload's default dashboard: big buttons for the most common
 * tasks and a short how-to. Counts are read live from the database.
 */
export async function Dashboard({ payload, i18n }: ServerProps) {
  const ka = i18n?.language !== "en";
  const [orders, enrollments, messages] = await Promise.all([
    payload.count({ collection: "orders", where: { status: { equals: "new" } } }),
    payload.count({ collection: "enrollment-requests", where: { handled: { equals: false } } }),
    payload.count({ collection: "contact-messages", where: { handled: { equals: false } } }),
  ]);
  const admin = "/admin";

  const tiles = [
    { href: `${admin}/collections/performances/create`, label: ka ? "ახალი სპექტაკლი" : "New performance", icon: "+" },
    { href: `${admin}/collections/products/create`, label: ka ? "ახალი პროდუქტი" : "New product", icon: "+" },
    {
      href: `${admin}/collections/orders?where[status][equals]=new`,
      label: ka ? `შეკვეთები (${orders.totalDocs} ახალი)` : `Orders (${orders.totalDocs} new)`,
      icon: "₾",
      highlight: orders.totalDocs > 0,
    },
    {
      href: `${admin}/collections/enrollment-requests?where[handled][equals]=false`,
      label: ka ? `განაცხადები (${enrollments.totalDocs} ახალი)` : `Enrollments (${enrollments.totalDocs} new)`,
      icon: "✎",
      highlight: enrollments.totalDocs > 0,
    },
    {
      href: `${admin}/collections/contact-messages?where[handled][equals]=false`,
      label: ka ? `შეტყობინებები (${messages.totalDocs} ახალი)` : `Messages (${messages.totalDocs} new)`,
      icon: "✉",
      highlight: messages.totalDocs > 0,
    },
    { href: "/ka", label: ka ? "საიტის ნახვა" : "View website", icon: "↗", external: true },
  ];

  return (
    <section className="haraki-dash" aria-label={ka ? "სწრაფი მოქმედებები" : "Quick actions"}>
      <h1 className="haraki-dash__title">{ka ? "გამარჯობა! რას გავაკეთებთ დღეს?" : "Hello! What would you like to do?"}</h1>
      <ul className="haraki-dash__tiles">
        {tiles.map((t) => (
          <li key={t.href}>
            <a
              href={t.href}
              className={`haraki-dash__tile${t.highlight ? " is-highlight" : ""}`}
              {...(t.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="haraki-dash__icon" aria-hidden="true">
                {t.icon}
              </span>
              <span>{t.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <ol className="haraki-dash__help">
        {ka ? (
          <>
            <li>ყველა ტექსტი ორ ენაზეა: ზემოთ, მარჯვენა კუთხეში აირჩიეთ <b>ქართული</b> ან <b>English</b> და შეავსეთ ორივე.</li>
            <li>ცვლილება საიტზე მაშინვე ჩანს, როგორც კი დააჭერთ <b>„შენახვა“</b>-ს.</li>
            <li>სპექტაკლის თარიღებს ამატებთ სპექტაკლის ფორმაში, ჩანართში <b>„ინფორმაცია და ბილეთები“</b>.</li>
            <li>ტელეფონი, მისამართი და სამუშაო საათები — <b>პარამეტრები → საიტის პარამეტრები</b>.</li>
          </>
        ) : (
          <>
            <li>Every text exists in two languages: pick <b>ქართული</b> or <b>English</b> at the top right and fill in both.</li>
            <li>Changes appear on the website as soon as you press <b>Save</b>.</li>
            <li>Add show dates in a performance’s <b>Details &amp; tickets</b> tab.</li>
            <li>Phone, address and opening hours: <b>Settings → Site settings</b>.</li>
          </>
        )}
      </ol>
    </section>
  );
}
