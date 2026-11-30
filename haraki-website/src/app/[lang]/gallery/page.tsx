import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { VideoEmbed } from "@/components/VideoEmbed";
import { getGallery, getSeo, pageTexts } from "@/lib/cms";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const galleryPage = pageTexts((await getSeo()).gallery);
  return buildMetadata({ locale: lang, path: "/gallery", title: galleryPage.meta.title[lang], description: galleryPage.meta.description[lang] });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [{ photos, videos }, seo] = await Promise.all([getGallery(), getSeo()]);
  const galleryPage = pageTexts(seo.gallery);

  return (
    <>
      <PageHeader eyebrow={dict.nav.gallery} title={galleryPage.meta.title[lang]} intro={galleryPage.intro[lang]} />
      <section aria-labelledby="photos" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="photos" title={dict.gallery.photos} />
          <Gallery
            items={photos.map((p) => ({
              src: p.image.src,
              large: p.image.large,
              alt: p.image.alt[lang],
              caption: p.caption[lang],
              width: p.image.width,
              height: p.image.height,
              position: p.image.position,
              credit: p.image.credit?.[lang],
            }))}
            labels={dict.gallery}
          />
        </Container>
      </section>
      {videos.length > 0 && (
        <section aria-labelledby="videos" className="theme-paper py-16 sm:py-24">
          <Container>
            <SectionHeading id="videos" title={dict.gallery.videos}>
              <span className="text-sm">{dict.gallery.videoConsent}</span>
            </SectionHeading>
            <ul className="grid gap-10 md:grid-cols-2">
              {videos.map((v) => (
                <li key={v.id}>
                  <VideoEmbed youtubeId={v.youtubeId} title={v.title[lang]} poster={v.poster} playLabel={dict.gallery.playVideo} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
