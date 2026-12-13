import Link from 'next/link';
import { categories, projectYear, stampDate, ui, type Locale, type Project } from '@/lib/content';
import { CardArt } from './CardArt';
import { Caps } from './Caps';
import { Corners } from './Viewfinder';

export function ProjectCard({
  project,
  lang,
  headingLevel = 3,
  className = '',
}: {
  project: Project & { no?: string; of?: string };
  lang: Locale;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <Link href={`/${lang}/work/${project.slug}`} className={`card cat-${project.category} ${className}`}>
      <div className="card-frame">
        <CardArt project={project} />
        <Corners />
        <div className="card-hud" aria-hidden="true">
          <span>
            <b>{project.no}</b> / {project.of}
          </span>
          <span>{stampDate(project.date)}</span>
        </div>
        <span className="card-play" aria-hidden="true">
          <span className="card-play-icon">▶</span>
          {ui[lang].play}
        </span>
      </div>
      <div className="card-info">
        <p className="card-meta">
          <span className="card-cat">{categories[project.category][lang]}</span>
          <span>{projectYear(project)}</span>
        </p>
        <H className="card-title"><Caps>{project.title[lang]}</Caps></H>
        <p className="card-client">{project.client}</p>
      </div>
    </Link>
  );
}
