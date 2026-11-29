import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/CourseCard";
import { EnrollmentForm } from "@/components/EnrollmentForm";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/Section";
import { getCourses, getSchoolPage, getSiteSettings } from "@/lib/cms";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/school">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const cms = await getSchoolPage();
  const schoolPage = { meta: cms.seo };
  return buildMetadata({ locale: lang, path: "/school", title: schoolPage.meta.title[lang], description: schoolPage.meta.description[lang] });
}

export default async function SchoolPage({ params }: PageProps<"/[lang]/school">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [cms, courses, contact] = await Promise.all([getSchoolPage(), getCourses(), getSiteSettings()]);
  const schoolPage = { meta: cms.seo, intro: cms.intro };

  return (
    <>
      <PageHeader eyebrow={dict.nav.school} title={schoolPage.meta.title[lang]} intro={schoolPage.intro[lang]} />

      <section aria-labelledby="courses" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="courses" title={dict.school.courses} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 4) * 100}>
                <CourseCard course={c} locale={lang} dict={dict} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="enroll" aria-labelledby="enroll-title" className="theme-paper scroll-mt-24 py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <SectionHeading id="enroll-title" title={dict.school.enrollTitle}>
              {dict.school.enrollIntro}
            </SectionHeading>
            <p className="text-sm text-muted">
              {dict.contact.phone}:{" "}
              <a className="font-semibold text-fg underline underline-offset-4" href={`tel:${contact.phoneHref}`}>
                {contact.phone}
              </a>
            </p>
          </div>
          <EnrollmentForm
            dict={dict}
            courses={courses.filter((c) => c.enrollmentOpen).map((c) => ({ slug: c.slug, name: c.name[lang], ageGroup: c.ageGroup[lang] }))}
          />
        </Container>
      </section>
    </>
  );
}
