import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { contacts, links, site } from './content';

const esc = (s: string) => s.replace(/[\\,;]/g, (c) => `\\${c}`);

/** A vCard 3.0 for one person (opens "Add to contacts" on iPhone and Android). */
export async function vcard(slug: string) {
  const c = contacts.find((p) => p.slug === slug);
  if (!c) return null;
  const [first, ...rest] = c.name.en.split(' ');
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `N:${esc(rest.join(' '))};${esc(first)};;;`,
    `FN:${esc(c.name.en)}`,
    `ORG:${esc(site.company)}`,
    `TITLE:${esc(c.role.en)}`,
    `TEL;TYPE=CELL:${c.phone.replace(/\s+/g, '')}`,
    `EMAIL;TYPE=INTERNET:${c.email}`,
    `URL:${site.url}/${c.slug}`,
    `URL:${site.url}`,
    `X-SOCIALPROFILE;TYPE=instagram:${links.instagram}`,
    'ADR;TYPE=WORK:;;;Tbilisi;;;Georgia',
  ];
  if (c.photo) {
    try {
      const img = await readFile(join(process.cwd(), 'public', c.photo));
      lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${img.toString('base64')}`);
    } catch {}
  }
  lines.push('END:VCARD');
  return { contact: c, text: lines.join('\r\n') + '\r\n' };
}
