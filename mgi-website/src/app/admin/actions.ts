'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { isAdmin, logIn, logOut } from '@/lib/auth';
import type { Category, Project } from '@/lib/content';
import { grab, type Grabbed } from '@/lib/grab';
import { deleteImage, readStoreFresh, saveImage, SITE_TAG, writeStore } from '@/lib/store';

async function guard() {
  if (!(await isAdmin())) throw new Error('Not signed in');
}

function refresh() {
  updateTag(SITE_TAG);
  revalidatePath('/', 'layout');
}

export async function loginAction(_: unknown, form: FormData) {
  if (await logIn(String(form.get('password') ?? ''))) redirect('/admin');
  return 'Wrong password';
}

export async function logoutAction() {
  await logOut();
  redirect('/admin');
}

export async function lookupAction(url: string): Promise<Grabbed | { error: string }> {
  await guard();
  try {
    return await grab(url);
  } catch (e) {
    return { error: `Could not read the link (${(e as Error).message}). Fill in the details by hand.` };
  }
}

export type Draft = {
  slug: string;
  titleKa: string;
  titleEn: string;
  summaryKa: string;
  summaryEn: string;
  client: string;
  date: string;
  category: Category;
  featured: boolean;
  kind: Grabbed['kind'];
  id: string;
  url: string;
  image: string;
};

const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

export async function saveAction(d: Draft): Promise<{ ok: true; slug: string } | { error: string }> {
  await guard();
  if (!d.titleKa && !d.titleEn) return { error: 'Add a title.' };
  if (!/^\d{4}(-\d{2}-\d{2})?$/.test(d.date)) return { error: 'Date must be YYYY-MM-DD (or just the year).' };
  const store = await readStoreFresh();
  const slug = slugify(d.slug) || slugify(d.titleEn) || slugify(d.client) || slugify(d.id) || `project-${Date.now()}`;

  let poster: string | undefined;
  if (d.image) {
    if (d.kind === 'youtube') poster = d.image; // YouTube thumbnails are permanent links
    else {
      // Instagram/Facebook image links expire, so keep a copy.
      try {
        const res = await fetch(d.image, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
        const type = res.headers.get('content-type') || 'image/jpeg';
        if (res.ok && type.startsWith('image/')) {
          await saveImage(slug, type, Buffer.from(await res.arrayBuffer()));
          poster = `/media/${slug}?v=${Date.now()}`;
        }
      } catch {}
    }
  }

  const old = store.projects.find((p) => p.slug === slug);
  const project: Project = {
    slug,
    title: { ka: d.titleKa || d.titleEn, en: d.titleEn || d.titleKa },
    client: d.client || 'MGI Production',
    date: d.date,
    category: d.category,
    featured: d.featured || undefined,
    summary: { ka: d.summaryKa || d.summaryEn, en: d.summaryEn || d.summaryKa },
    posts: d.kind === 'instagram' ? [d.id] : [],
    youtube: d.kind === 'youtube' ? [d.id] : undefined,
    facebook: d.kind === 'facebook' ? [d.url] : undefined,
    link: d.kind === 'link' ? d.url : undefined,
    poster: poster ?? old?.poster,
  };
  store.projects = [...store.projects.filter((p) => p.slug !== slug), project];
  store.hidden = store.hidden.filter((s) => s !== slug);
  await writeStore(store);
  refresh();
  return { ok: true, slug };
}

/** Removes a project: added ones are deleted, built-in ones are hidden (can be restored). */
export async function removeAction(slug: string, builtIn: boolean) {
  await guard();
  const store = await readStoreFresh();
  store.projects = store.projects.filter((p) => p.slug !== slug);
  if (builtIn && !store.hidden.includes(slug)) store.hidden.push(slug);
  await writeStore(store);
  await deleteImage(slug);
  refresh();
}

export async function restoreAction(slug: string) {
  await guard();
  const store = await readStoreFresh();
  store.hidden = store.hidden.filter((s) => s !== slug);
  await writeStore(store);
  refresh();
}
