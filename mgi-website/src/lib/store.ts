// Storage for projects added through /admin.
// On Vercel: Upstash Redis (Vercel → Storage → Upstash for Redis), env KV_REST_API_URL + KV_REST_API_TOKEN
// (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN). Without them (local dev): files in .data/.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Project } from './content';

// home: the projects on the home page, in order (unset = the built-in picks).
export type Stored = { projects: Project[]; hidden: string[]; home?: string[] };
const KEY = 'mgi:site';
export const SITE_TAG = 'site';

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
export const hasRemoteStore = Boolean(url && token);
const dataDir = join(process.cwd(), '.data');
const empty = (): Stored => ({ projects: [], hidden: [] });

async function redis(cmd: unknown[]) {
  const res = await fetch(url!, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(cmd), cache: 'no-store' });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  return (await res.json()).result;
}

/** Cached read (tag "site"); the admin invalidates it after each change. */
export async function readStore(): Promise<Stored> {
  try {
    if (hasRemoteStore) {
      const res = await fetch(`${url}/get/${KEY}`, { headers: { Authorization: `Bearer ${token}` }, next: { tags: [SITE_TAG] } });
      const { result } = await res.json();
      return result ? { ...empty(), ...JSON.parse(result) } : empty();
    }
    return { ...empty(), ...JSON.parse(await readFile(join(dataDir, 'site.json'), 'utf8')) };
  } catch {
    return empty();
  }
}

/** Uncached read for the admin itself. */
export async function readStoreFresh(): Promise<Stored> {
  if (!hasRemoteStore) return readStore();
  const result = await redis(['GET', KEY]);
  return result ? { ...empty(), ...JSON.parse(result) } : empty();
}

export async function writeStore(data: Stored) {
  if (hasRemoteStore) return void (await redis(['SET', KEY, JSON.stringify(data)]));
  await mkdir(dataDir, { recursive: true });
  await writeFile(join(dataDir, 'site.json'), JSON.stringify(data, null, 2));
}

// Images (thumbnails grabbed from Instagram/Facebook, whose links expire) — stored as base64.
export async function saveImage(slug: string, type: string, bytes: Buffer) {
  const value = JSON.stringify({ type, data: bytes.toString('base64') });
  if (hasRemoteStore) return void (await redis(['SET', `mgi:img:${slug}`, value]));
  await mkdir(join(dataDir, 'img'), { recursive: true });
  await writeFile(join(dataDir, 'img', `${slug}.json`), value);
}

export async function loadImage(slug: string): Promise<{ type: string; bytes: Buffer } | null> {
  try {
    const raw = hasRemoteStore ? await redis(['GET', `mgi:img:${slug}`]) : await readFile(join(dataDir, 'img', `${slug}.json`), 'utf8');
    if (!raw) return null;
    const { type, data } = JSON.parse(raw);
    return { type, bytes: Buffer.from(data, 'base64') };
  } catch {
    return null;
  }
}

export async function deleteImage(slug: string) {
  if (hasRemoteStore) await redis(['DEL', `mgi:img:${slug}`]);
}
