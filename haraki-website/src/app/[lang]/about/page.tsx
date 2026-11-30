import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { TeamCard } from "@/components/TeamCard";
import { getAboutPage, getTeam } from "@/lib/cms";
import type { TeamMember } from "@/lib/cms-types";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const aboutPage = { meta: (await getAboutPage()).seo };
  return buildMetadata({ locale: lang, path: "/about", title: aboutPage.meta.title[lang], description: aboutPage.meta.description[lang] });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [cms, team] = await Promise.all([getAboutPage(), getTeam()]);
  const aboutPage = { ...cms, meta: cms.seo };
  const inGroup = (g: TeamMember["groups"][number]) => team.filter((m) => m.groups.includes(g));
  const founders = inGroup("founders");
  const actors = inGroup("ensemble");
  const guestDirectors = inGroup("guest-directors");
  const creative = inGroup("creative");
  const teachers = inGroup("teachers");

  return (
    <>
      <PageHeader eyebrow={dict.nav.about} title={aboutPage.meta.title[lang]} intro={aboutPage.intro[lang]} />

      <section aria-labelledby="history" className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <SectionHeading id="history" title={dict.about.history} />
            <div className="measure space-y-5 text-lg">
              {aboutPage.history[lang].map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <ol className="relative space-y-8 border-l-2 border-fg pl-8 lg:mt-24">
            {aboutPage.milestones.map((m, i) => (
              <Reveal as="li" key={`${m.year}-${i}`} delay={(i % 6) * 80} className="relative">
                <span aria-hidden="true" className="absolute top-2 -left-[2.45rem] h-3 w-3 rotate-45 bg-fg" />
                <p className="font-display text-3xl font-bold">{m.year}</p>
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

      {(aboutPage.tours.length > 0 || aboutPage.awards.length > 0) && (
        <section aria-label={dict.about.tours} className="py-16 sm:py-24">
          <Container className="grid gap-12 md:grid-cols-2">
            {[
              { id: "tours", title: dict.about.tours, items: aboutPage.tours },
              { id: "awards", title: dict.about.awards, items: aboutPage.awards },
            ]
              .filter((b) => b.items.length)
              .map((b) => (
                <div key={b.id}>
                  <SectionHeading id={b.id} title={b.title} />
                  <ul className="divide-y divide-line border-y border-line">
                    {b.items.map((t, i) => (
                      <li key={i} className="py-3 text-lg">
                        {t[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </Container>
        </section>
      )}

      {founders.length > 0 && (
      <section aria-labelledby="founders" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="founders" title={dict.about.director} />
          <ul className="grid gap-10 sm:grid-cols-2">
            {founders.map((m, i) => (
              <Reveal
                as="li"
                key={m.id}
                delay={i * 120}
                className="grid grid-cols-[7rem_minmax(0,1fr)] items-end gap-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-5"
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                  {m.photo ? (
                    <Image src={m.photo.src} alt={m.photo.alt[lang]} fill sizes="11rem" style={{ objectPosition: m.photo.position ?? "50% 20%" }} className="object-cover grayscale" />
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-display text-5xl font-bold text-muted">
                      {m.name[lang]
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-bold [overflow-wrap:anywhere] sm:text-3xl">{m.name[lang]}</h3>
                  <p className="eyebrow mt-2">{m.role[lang]}</p>
                  {m.bio && <p className="mt-4 text-muted">{m.bio[lang]}</p>}
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      )}

      {actors.length > 0 && (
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
      )}

      {guestDirectors.length > 0 && (
      <section aria-labelledby="guest-directors" className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading id="guest-directors" title={dict.about.guestDirectors} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {guestDirectors.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 4) * 100}>
                <TeamCard member={m} locale={lang} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      )}

      {creative.length > 0 && (
      <section aria-labelledby="creative" className="border-t border-line py-16 sm:py-24">
        <Container>
          <SectionHeading id="creative" title={dict.about.creative} />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {creative.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 4) * 100}>
                <TeamCard member={m} locale={lang} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      )}

      {teachers.length > 0 && (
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
      )}
    </>
  );
}
