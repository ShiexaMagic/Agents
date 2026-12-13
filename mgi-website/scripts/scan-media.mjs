// Finds project thumbnails and clips in public/work/ and writes src/lib/media.generated.json.
// Name files after the project slug: public/work/<slug>.jpg (or .jpeg/.png/.webp) and,
// optionally, public/work/<slug>.mp4 (or .webm) for a short muted loop.
// Runs automatically before `npm run dev` and `npm run build`.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, basename, join } from 'node:path';

const root = join(import.meta.dirname, '..');
const dir = join(root, 'public/work');
const media = {};
if (existsSync(dir)) {
  for (const file of readdirSync(dir).sort()) {
    const ext = extname(file).toLowerCase();
    const slug = basename(file, extname(file));
    const kind = ['.jpg', '.jpeg', '.png', '.webp', '.avif'].includes(ext) ? 'poster' : ['.mp4', '.webm'].includes(ext) ? 'video' : null;
    if (!kind) continue;
    (media[slug] ??= {})[kind] = `/work/${file}`;
  }
}
writeFileSync(join(root, 'src/lib/media.generated.json'), JSON.stringify(media, null, 2) + '\n');
console.log(`[media] ${Object.keys(media).length} project(s) with thumbnails`);
