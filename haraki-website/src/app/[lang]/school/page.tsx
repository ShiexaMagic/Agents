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
  const openCourses = courses.filter((c) => c.enrollmentOpen);
  const applicationsOpen = cms.applicationsOpen && openCourses.length > 0;

  return (
    <>
      <PageHeader eyebrow={dict.nav.school} title={schoolPage.meta.title[lang]} intro={schoolPage.intro[lang]} />

      <section aria-labelledby="courses" className="py-16 sm:py-24">
        <Container>
          <SectionHeading id="courses" title={dict.school.courses} />
          <ul className={`grid gap-6 sm:grid-cols-2 ${courses.length > 2 ? "lg:grid-cols-4" : ""}`}>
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
              {applicationsOpen ? dict.school.enrollIntro : null}
            </SectionHeading>
            <p className="text-sm text-muted">
              {dict.contact.phone}:{" "}
              <a className="font-semibold text-fg underline underline-offset-4" href={`tel:${contact.phoneHref}`}>
                {contact.phone}
              </a>
            </p>
          </div>
          {applicationsOpen ? (
            <EnrollmentForm dict={dict} courses={openCourses.map((c) => ({ slug: c.slug, name: c.name[lang], ageGroup: c.ageGroup[lang] }))} />
          ) : (
            <div className="border-2 border-fg p-6 sm:p-8">
              <p className="font-display text-2xl font-bold">{dict.school.applicationsClosed}</p>
              {cms.applicationsNote && <p className="mt-4 whitespace-pre-line text-lg">{cms.applicationsNote[lang]}</p>}
              <p className="mt-6">
                {dict.contact.email}:{" "}
                <a className="font-semibold underline underline-offset-4" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
