// Everything the pages show: the built-in projects from content.ts plus those added in /admin.
import { cache } from 'react';
import { clients as baseClients, featuredOrder, projects as baseProjects, stats as baseStats, type Project } from './content';
import { readStore } from './store';

export type SiteProject = Project & { no: string; of: string };

export const getSite = cache(async () => {
  const stored = await readStore();
  const added = new Map(stored.projects.map((p) => [p.slug, p]));
  const merged = [
    ...baseProjects
      .filter((p) => !stored.hidden.includes(p.slug) && !added.has(p.slug))
      .map((p) => ({ ...p, featured: featuredOrder.includes(p.slug) })),
    ...stored.projects,
  ].sort((a, b) => b.date.localeCompare(a.date));
  const of = String(merged.length).padStart(2, '0');
  const projects: SiteProject[] = merged.map((p, i) => ({ ...p, no: String(i + 1).padStart(2, '0'), of }));
  const clients = [...baseClients];
  for (const p of stored.projects) if (p.client && !clients.includes(p.client)) clients.push(p.client);
  return { projects, clients, stats: { ...baseStats, projects: projects.length, clients: clients.length } };
});
