import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { socialIcons } from "@/components/Icons";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { getSeo, getSiteSettings, pageTexts } from "@/lib/cms";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const contactPage = pageTexts((await getSeo()).contact);
  return buildMetadata({ locale: lang, path: "/contact", title: contactPage.meta.title[lang], description: contactPage.meta.description[lang] });
}

/** The theatre's Google Maps place ("Haraki Theater"). */
const GOOGLE_MAPS_PLACE_URL = "https://maps.app.goo.gl/E7fLRj4QSpqapVFE8";

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [contact, seo] = await Promise.all([getSiteSettings(), getSeo()]);
  const contactPage = pageTexts(seo.contact);
  const { lat, lng } = contact.map;
  const d = 0.004; // map viewport size around the pin
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d / 2}%2C${lng + d}%2C${lat + d / 2}&layer=mapnik&marker=${lat}%2C${lng}`;
  // "Open map" goes to the theatre's own Google Maps place (directions, photos, reviews).
  const mapLink = GOOGLE_MAPS_PLACE_URL;

  return (
    <>
      <PageHeader eyebrow={dict.nav.contact} title={contactPage.meta.title[lang]} intro={contactPage.intro[lang]} />

      <section aria-label={seo.siteName[lang]} className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-10">
            <div>
              <h2 className="eyebrow mb-2">{dict.contact.address}</h2>
              <address className="text-xl not-italic">{contact.address[lang]}</address>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="eyebrow mb-2">{dict.contact.phone}</h2>
                <a href={`tel:${contact.phoneHref}`} className="text-xl underline-offset-4 hover:underline">
                  {contact.phone}
                </a>
              </div>
              <div className="min-w-0">
                <h2 className="eyebrow mb-2">{dict.contact.email}</h2>
                <a href={`mailto:${contact.email}`} className="text-lg break-all underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </div>
            </div>
            <div>
              <h2 className="eyebrow mb-3">{dict.contact.hours}</h2>
              <dl className="divide-y divide-line border-y border-line">
                {contact.boxOffice.map((row) => (
                  <div key={row.days.en} className="flex justify-between gap-4 py-2.5">
                    <dt>{row.days[lang]}</dt>
                    <dd className="font-accent">{typeof row.hours === "string" ? row.hours : row.hours[lang]}</dd>
                  </div>
                ))}
              </dl>
              {contact.boxOfficeNote && <p className="mt-3 text-sm text-muted">{contact.boxOfficeNote[lang]}</p>}
            </div>
            <div>
              <h2 className="eyebrow mb-3">{dict.contact.social}</h2>
              <ul className="flex flex-wrap gap-2">
                {contact.social.map((s) => {
                  const Icon = socialIcons[s.network];
                  return (
                    <li key={s.network}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-accent inline-flex min-h-11 items-center gap-2 border border-line px-4 transition-colors hover:bg-fg hover:text-bg"
                      >
                        <Icon /> {s.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="sr-only">{dict.contact.map}</h2>
            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
              <iframe
                src={mapSrc}
                title={dict.contact.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full grayscale"
              />
            </div>
            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4">
              {dict.contact.openInMaps}
            </a>
          </div>
        </Container>
      </section>

      <section aria-labelledby="write" className="theme-paper py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <SectionHeading id="write" title={dict.contact.writeUs} />
          <ContactForm dict={dict} />
        </Container>
      </section>
    </>
  );
}
