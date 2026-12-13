// Copies an export made by the MGI Instagram Collector extension into the site.
// Usage: npm run import-instagram -- ~/Downloads/MGI-instagram
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const src = resolve(process.argv[2] || '');
const json = join(src, 'instagram.json');
if (!process.argv[2] || !existsSync(json)) {
  console.error('Usage: npm run import-instagram -- <path to the MGI-instagram folder>');
  process.exit(1);
}

const root = resolve(import.meta.dirname, '..');
const data = JSON.parse(readFileSync(json, 'utf8'));
writeFileSync(join(root, 'content/instagram.json'), JSON.stringify(data, null, 2) + '\n');

const images = join(src, 'images');
if (existsSync(images)) {
  mkdirSync(join(root, 'public/instagram'), { recursive: true });
  cpSync(images, join(root, 'public/instagram/images'), { recursive: true });
}

console.log(`Imported ${data.posts?.length ?? 0} posts from @${data.profile?.username || '?'}.`);
