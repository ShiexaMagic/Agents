import Link from 'next/link';
import { categories, projectYear, type Locale, type Project } from '@/lib/content';

export function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <Link href={`/${lang}/work/${project.slug}`} className={`card cat-${project.category}`}>
      <span className="card-meta">
        {categories[project.category][lang]} · {projectYear(project)}
      </span>
      <span className="card-title">{project.title[lang]}</span>
      <span className="card-client">{project.client}</span>
      <span className="card-play" aria-hidden="true">▶</span>
    </Link>
  );
}
