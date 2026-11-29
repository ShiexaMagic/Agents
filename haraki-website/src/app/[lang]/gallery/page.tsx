import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { VideoEmbed } from "@/components/VideoEmbed";
import { photos, videos } from "@/content/gallery";
import { galleryPage } from "@/content/pages";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: "/gallery", title: galleryPage.meta.title[lang], description: galleryPage.meta.description[lang] });
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <PageHeader eyebrow={dict.nav.gallery} title={galleryPage.meta.title[lang]} intro={galleryPage.intro[lang]} />
      <section aria-labelledby="photos" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="photos" title={dict.gallery.photos} />
          <Gallery
            items={photos.map((p) => ({ src: p.src, alt: p.alt[lang], caption: p.caption[lang], width: p.width, height: p.height }))}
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
                <li key={v.youtubeId}>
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
