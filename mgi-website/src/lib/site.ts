// Everything the pages show: the built-in projects from content.ts plus those added in /admin.
import { cache } from 'react';
import { clients as baseClients, featuredOrder, projects as baseProjects, stats as baseStats, type Project } from './content';
import { readStore, type Stored } from './store';

export type SiteProject = Project & { no: string; of: string };

/** Site text uses no long dashes: "A — B" becomes "A: B" in titles and "A, B" elsewhere. */
const undash = (s: string, title = false) =>
  s.replace(/\s+[—–]\s+/g, title ? ': ' : ', ').replace(/[—–]/g, '-');
const clean = (p: Project): Project => ({
  ...p,
  title: { ka: undash(p.title.ka, true), en: undash(p.title.en, true) },
  summary: { ka: undash(p.summary.ka), en: undash(p.summary.en) },
  client: undash(p.client, true),
});

/** Slugs of the home-page favourites, in order. Until the admin sets them: projects ticked there, then the built-in picks. */
export function homeSlugs(store: Stored, all: Project[]) {
  const exists = new Set(all.map((p) => p.slug));
  if (store.home) return store.home.filter((s) => exists.has(s));
  const own = store.projects.filter((p) => p.featured && !featuredOrder.includes(p.slug)).sort((a, b) => b.date.localeCompare(a.date)).map((p) => p.slug);
  const base = featuredOrder.filter((s) => exists.has(s) && (store.projects.find((p) => p.slug === s)?.featured ?? true));
  return [...own, ...base].slice(0, 6);
}

export const getSite = cache(async () => {
  const stored = await readStore();
  const added = new Map(stored.projects.map((p) => [p.slug, p]));
  const all = [
    ...baseProjects.filter((p) => !stored.hidden.includes(p.slug) && !added.has(p.slug)),
    ...stored.projects,
  ];
  const home = homeSlugs(stored, all);
  const merged = all
    .map((p) => clean({ ...p, featured: home.includes(p.slug) }))
    .sort((a, b) => b.date.localeCompare(a.date));
  const of = String(merged.length).padStart(2, '0');
  const projects: SiteProject[] = merged.map((p, i) => ({ ...p, no: String(i + 1).padStart(2, '0'), of }));
  const favourites = home.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  const clients = [...baseClients];
  for (const p of stored.projects) { const c = undash(p.client, true); if (c && !clients.includes(c)) clients.push(c); }
  return { projects, favourites, clients, stats: { ...baseStats, projects: projects.length, clients: clients.length } };
});
