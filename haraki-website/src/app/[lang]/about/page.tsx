import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { TeamCard } from "@/components/TeamCard";
import { aboutPage } from "@/content/pages";
import { actors, director, teachers } from "@/content/team";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: "/about", title: aboutPage.meta.title[lang], description: aboutPage.meta.description[lang] });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <PageHeader eyebrow={dict.nav.about} title={aboutPage.meta.title[lang]} intro={aboutPage.intro[lang]} />

      <section aria-labelledby="history" className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <SectionHeading id="history" title={dict.about.history} />
            <div className="space-y-5 text-lg">
              {aboutPage.history[lang].map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <ol className="relative space-y-8 border-l-2 border-fg pl-8 lg:mt-24">
            {aboutPage.milestones.map((m, i) => (
              <Reveal as="li" key={m.year} delay={i * 100} className="relative">
                <span aria-hidden="true" className="absolute top-2 -left-[2.45rem] h-3 w-3 rotate-45 bg-fg" />
                <p className="font-display text-3xl font-black">{m.year}</p>
                <p className="text-muted">{m.text[lang]}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="mission" className="theme-paper py-16 sm:py-24">
        <Container className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
          <Logo className="mx-auto h-56 sm:h-72" />
          <div>
            <h2 id="mission" className="eyebrow mb-4">
              {dict.about.mission}
            </h2>
            <Reveal as="p" className="font-display text-2xl leading-snug font-bold sm:text-4xl">
              {aboutPage.mission[lang]}
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="director" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="director" title={dict.about.director} />
          <Reveal className="grid gap-8 md:grid-cols-[minmax(0,22rem)_1fr] md:items-end">
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
              <Image src={director.photo.src} alt={director.photo.alt[lang]} fill sizes="(min-width: 768px) 22rem, 100vw" className="object-cover grayscale" />
            </div>
            <div>
              <h3 className="text-4xl font-black">{director.name[lang]}</h3>
              <p className="eyebrow mt-2">{director.role[lang]}</p>
              <p className="mt-6 max-w-2xl text-lg text-muted">{director.bio[lang]}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="actors" className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading id="actors" title={dict.about.actors} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {actors.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 4) * 100}>
                <TeamCard member={m} locale={lang} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="teachers" className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading id="teachers" title={dict.about.teachers} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {teachers.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 4) * 100}>
                <TeamCard member={m} locale={lang} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
