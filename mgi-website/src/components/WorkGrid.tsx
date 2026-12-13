'use client';

import { useEffect, useState } from 'react';
import { categories, type Category, type Locale, type Project } from '@/lib/content';
import { ProjectCard } from './ProjectCard';

type Filter = 'all' | Category;
const order: Category[] = ['commercial', 'live', 'event', 'backstage'];

export function WorkGrid({ projects, lang, allLabel, filterLabel }: { projects: Project[]; lang: Locale; allLabel: string; filterLabel: string }) {
  const [filter, setFilter] = useState<Filter>('all');

  // Allow deep links such as /en/work?cat=live.
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get('cat');
    if (cat && (order as string[]).includes(cat)) setFilter(cat as Category);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === 'all') url.searchParams.delete('cat');
    else url.searchParams.set('cat', f);
    window.history.replaceState(null, '', url);
  };

  const count = (f: Filter) => (f === 'all' ? projects.length : projects.filter((p) => p.category === f).length);
  const shown = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="filters" role="group" aria-label={filterLabel}>
        {(['all', ...order] as Filter[]).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)}>
            {f === 'all' ? allLabel : categories[f][lang]}
            <sup>{count(f)}</sup>
          </button>
        ))}
      </div>
      <div className="work-grid" aria-live="polite">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} lang={lang} />
        ))}
      </div>
    </>
  );
}
