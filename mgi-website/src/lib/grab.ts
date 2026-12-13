// Reads a pasted link (YouTube, Instagram, Facebook or any page) and returns what it can find.
export type Grabbed = {
  kind: 'youtube' | 'instagram' | 'facebook' | 'link';
  id: string; // YouTube id, Instagram shortcode, or the URL itself
  url: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD or ''
  author: string;
  image: string; // remote image URL or ''
};

const UA_BROWSER = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const UA_CRAWLER = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';

const decode = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function meta(html: string, prop: string) {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*content=["']([^"']*)["']|<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${prop}["']`, 'i');
  const m = html.match(re);
  return m ? decode(m[1] ?? m[2] ?? '') : '';
}

async function page(url: string, ua: string) {
  const res = await fetch(url, { headers: { 'User-Agent': ua, 'Accept-Language': 'en', Cookie: 'CONSENT=YES+1' }, cache: 'no-store', redirect: 'follow', signal: AbortSignal.timeout(8000) });
  return res.ok ? res.text() : '';
}

const months: Record<string, string> = { january: '01', february: '02', march: '03', april: '04', may: '05', june: '06', july: '07', august: '08', september: '09', october: '10', november: '11', december: '12' };
function englishDate(s: string) {
  const m = s.match(/(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})/i);
  return m ? `${m[3]}-${months[m[1].toLowerCase()]}-${m[2].padStart(2, '0')}` : '';
}

export function youtubeId(u: string) {
  const m = u.match(/(?:youtu\.be\/|v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/);
  return m?.[1] ?? '';
}
export function instagramCode(u: string) {
  return u.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reel|reels|tv)\/([\w-]+)/)?.[1] ?? '';
}

export async function grab(input: string): Promise<Grabbed> {
  const url = input.trim();
  const yt = youtubeId(url);
  if (yt) {
    const watch = `https://www.youtube.com/watch?v=${yt}`;
    const [o, html]: [{ title?: string; author_name?: string }, string] = await Promise.all([
      fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(watch)}`, { cache: 'no-store', signal: AbortSignal.timeout(8000) }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      page(watch, UA_BROWSER).catch(() => ''),
    ]);
    const date = html.match(/"(?:uploadDate|publishDate)":"(\d{4}-\d{2}-\d{2})/)?.[1] ?? '';
    const desc = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/)?.[1];
    let image = `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
    const max = `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg`;
    if ((await fetch(max, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(5000) }).catch(() => null))?.ok) image = max;
    return {
      kind: 'youtube', id: yt, url: watch,
      title: o.title || meta(html, 'og:title'),
      description: desc ? JSON.parse(`"${desc}"`) : meta(html, 'og:description'),
      date, author: o.author_name || '', image,
    };
  }

  const ig = instagramCode(url);
  if (ig) {
    const html = await page(`https://www.instagram.com/p/${ig}/`, UA_CRAWLER).catch(() => '');
    const d = meta(html, 'og:description') || meta(html, 'description');
    // e.g. 12 likes, 1 comments - mgi.production on June 23, 2026: "Caption…"
    const caption = d.match(/:\s*["“]([\s\S]*)["”]\.?\s*$/)?.[1] ?? '';
    const title = meta(html, 'og:title').replace(/\s*•\s*Instagram.*$/i, '').replace(/ on Instagram:.*$/i, '');
    return {
      kind: 'instagram', id: ig, url: `https://www.instagram.com/p/${ig}/`,
      title: caption.split('\n')[0].slice(0, 90) || title, description: caption, date: englishDate(d),
      author: d.match(/- ([\w.]+) on /)?.[1] ?? '', image: meta(html, 'og:image'),
    };
  }

  const isFb = /(^|\.)facebook\.com|fb\.watch/.test(url);
  const html = await page(url, isFb ? UA_CRAWLER : UA_BROWSER).catch(() => '');
  return {
    kind: isFb ? 'facebook' : 'link', id: url, url,
    title: meta(html, 'og:title') || decode(html.match(/<title>([^<]*)/i)?.[1] ?? ''),
    description: meta(html, 'og:description'),
    date: (meta(html, 'article:published_time') || meta(html, 'og:updated_time')).slice(0, 10),
    author: meta(html, 'og:site_name'), image: meta(html, 'og:image'),
  };
}
