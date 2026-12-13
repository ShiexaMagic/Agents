'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { isAdmin, logIn, logOut } from '@/lib/auth';
import { featuredOrder, projects as builtIn, type Category, type Project } from '@/lib/content';
import { grab, type Grabbed } from '@/lib/grab';
import { homeSlugs } from '@/lib/site';
import { deleteImage, readStoreFresh, saveImage, SITE_TAG, writeStore, type Stored } from '@/lib/store';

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
  /** Slug of the project being edited; empty when adding a new one. */
  editing?: string;
};

const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

/** The project as the site shows it now: the admin's copy if there is one, else the built-in one. */
function current(store: { projects: Project[] }, slug: string) {
  const own = store.projects.find((p) => p.slug === slug);
  if (own) return own;
  const base = builtIn.find((p) => p.slug === slug);
  return base && { ...base, featured: featuredOrder.includes(slug) };
}

/** Turns the image field into the poster to store: an uploaded file or an expiring link is copied into storage. */
async function posterFor(slug: string, image: string, kind: Grabbed['kind'], old?: string): Promise<string | undefined> {
  if (!image) return undefined; // no thumbnail: the designed frame is shown
  if (image === old) return old;
  if (image.startsWith('data:image/')) {
    const [head, data] = image.split(',', 2);
    await saveImage(slug, head.slice(5).split(';')[0], Buffer.from(data, 'base64'));
    return `/media/${slug}?v=${Date.now()}`;
  }
  if (image.startsWith('/') || kind === 'youtube' || /^https:\/\/i\d?\.ytimg\.com\//.test(image)) return image; // permanent links
  // Instagram/Facebook image links expire, so keep a copy.
  try {
    const res = await fetch(image, { cache: 'no-store', signal: AbortSignal.timeout(10000) });
    const type = res.headers.get('content-type') || 'image/jpeg';
    if (res.ok && type.startsWith('image/')) {
      await saveImage(slug, type, Buffer.from(await res.arrayBuffer()));
      return `/media/${slug}?v=${Date.now()}`;
    }
  } catch {}
  return image;
}

export async function saveAction(d: Draft): Promise<{ ok: true; slug: string } | { error: string }> {
  await guard();
  if (!d.titleKa && !d.titleEn) return { error: 'Add a title.' };
  if (!/^\d{4}(-\d{2}-\d{2})?$/.test(d.date)) return { error: 'Date must be YYYY-MM-DD (or just the year).' };
  const store = await readStoreFresh();
  const slug = d.editing || slugify(d.slug) || slugify(d.titleEn) || slugify(d.client) || slugify(d.id) || `project-${Date.now()}`;
  const old = current(store, slug);
  if (!d.editing && old) return { error: `A project with the address “${slug}” already exists. Change the English title, or edit that project instead.` };

  const fields = {
    title: { ka: d.titleKa || d.titleEn, en: d.titleEn || d.titleKa },
    client: d.client || 'MGI Production',
    date: d.date,
    category: d.category,
    featured: d.featured,
    summary: { ka: d.summaryKa || d.summaryEn, en: d.summaryEn || d.summaryKa },
    poster: await posterFor(slug, d.image, d.kind, old?.poster),
  };
  const project: Project = old && d.editing
    ? { ...old, ...fields } // videos and links stay as they are
    : {
        slug,
        ...fields,
        posts: d.kind === 'instagram' ? [d.id] : [],
        youtube: d.kind === 'youtube' ? [d.id] : undefined,
        facebook: d.kind === 'facebook' ? [d.url] : undefined,
        link: d.kind === 'link' ? d.url : undefined,
      };
  if (!project.poster?.startsWith('/media/')) await deleteImage(slug);
  const home = homeSlugs(store, allProjects(store));
  store.projects = [...store.projects.filter((p) => p.slug !== slug), project];
  store.hidden = store.hidden.filter((s) => s !== slug);
  store.home = d.featured ? (home.includes(slug) ? home : [...home, slug]) : home.filter((s) => s !== slug);
  await writeStore(store);
  refresh();
  return { ok: true, slug };
}

/** Every project on the site, as the admin's store sees it. */
function allProjects(store: Stored) {
  const own = new Set(store.projects.map((p) => p.slug));
  return [...builtIn.filter((p) => !store.hidden.includes(p.slug) && !own.has(p.slug)), ...store.projects];
}

/** Sets the home-page favourites, in order. */
export async function homeAction(slugs: string[]) {
  await guard();
  const store = await readStoreFresh();
  store.home = [...new Set(slugs)];
  await writeStore(store);
  refresh();
}

/** Quick change of a project's type from the list. */
export async function categoryAction(slug: string, category: Category) {
  await guard();
  const store = await readStoreFresh();
  const old = current(store, slug);
  if (!old) return;
  store.projects = [...store.projects.filter((p) => p.slug !== slug), { ...old, category }];
  await writeStore(store);
  refresh();
}

/** Drops the changes made here to a built-in project. */
export async function revertAction(slug: string) {
  await guard();
  const store = await readStoreFresh();
  store.projects = store.projects.filter((p) => p.slug !== slug);
  await writeStore(store);
  await deleteImage(slug);
  refresh();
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
