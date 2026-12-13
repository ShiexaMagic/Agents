'use client';

import { useRef, useState, useTransition } from 'react';
import type { Category, Project } from '@/lib/content';
import { categoryAction, homeAction, lookupAction, removeAction, restoreAction, revertAction, saveAction, type Draft } from './actions';

type Item = Project & { builtIn: boolean; edited: boolean };
const cats: [Category, string][] = [['commercial', 'Commercial'], ['event', 'Event'], ['live', 'Live stream'], ['backstage', 'Backstage']];
const catName = Object.fromEntries(cats) as Record<Category, string>;
const today = () => new Date().toISOString().slice(0, 10);
const blank: Draft = { slug: '', titleKa: '', titleEn: '', summaryKa: '', summaryEn: '', client: '', date: today(), category: 'commercial', featured: false, kind: 'link', id: '', url: '', image: '' };
const kindName = { youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', link: 'Link' } as const;

function guessCategory(text: string): Category {
  const t = text.toLowerCase();
  if (/live|stream|ლაივ|პირდაპირ|ტრანსლაცი/.test(t)) return 'live';
  if (/backstage|bts|ბექსთეიჯ/.test(t)) return 'backstage';
  if (/festival|fest|graduation|show|cup|championship|ფესტივალ|გამოსაშვებ|ჩემპიონატ|თასი/.test(t)) return 'event';
  return 'commercial';
}
const isGeorgian = (s: string) => /[Ⴀ-ჿ]/.test(s);

/** A project as it is now, turned into an editable draft. */
function toDraft(p: Item): Draft {
  const [kind, id, url]: [Draft['kind'], string, string] = p.youtube?.length
    ? ['youtube', p.youtube[0], `https://youtu.be/${p.youtube[0]}`]
    : p.facebook?.length
      ? ['facebook', p.facebook[0], p.facebook[0]]
      : p.posts.length
        ? ['instagram', p.posts[0], `https://www.instagram.com/p/${p.posts[0]}/`]
        : ['link', p.link ?? '', p.link ?? ''];
  return {
    slug: p.slug, editing: p.slug,
    titleKa: p.title.ka, titleEn: p.title.en, summaryKa: p.summary.ka, summaryEn: p.summary.en,
    client: p.client, date: p.date, category: p.category, featured: Boolean(p.featured),
    kind, id, url, image: p.poster ?? '',
  };
}

/** Shrinks a photo in the browser (max 1600 px wide, JPEG) so it uploads fast. */
function shrink(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1600 / img.width);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = () => reject(new Error('This file is not an image the browser can read.'));
    img.src = URL.createObjectURL(file);
  });
}

function DraftForm({ draft, setDraft, busy, onSave, onCancel }: {
  draft: Draft; setDraft: (d: Draft) => void; busy: boolean; onSave: () => void; onCancel: () => void;
}) {
  const file = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState('');
  const set = (k: keyof Draft, v: string | boolean) => setDraft({ ...draft, [k]: v });
  const ytThumb = draft.kind === 'youtube' && draft.id ? `https://i.ytimg.com/vi/${draft.id}/hqdefault.jpg` : '';

  const pick = async (f?: File) => {
    if (!f) return;
    setErr('');
    try {
      setDraft({ ...draft, image: await shrink(f) });
    } catch (e) {
      setErr((e as Error).message);
    }
  };

  return (
    <div className="draft">
      <div className="thumbcol">
        <div
          className="drop"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}
        >
          {draft.image ? <img src={draft.image} alt="" className="thumb" /> : <div className="thumb empty">No thumbnail<br />(the site shows a designed frame)</div>}
        </div>
        <input ref={file} type="file" accept="image/*" hidden onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ''; }} />
        <div className="thumbtools">
          <button type="button" className="ghost small" onClick={() => file.current?.click()} disabled={busy}>Upload image…</button>
          {ytThumb && draft.image !== ytThumb ? <button type="button" className="ghost small" onClick={() => set('image', ytThumb)} disabled={busy}>Use YouTube frame</button> : null}
          {draft.image ? <button type="button" className="ghost small" onClick={() => set('image', '')} disabled={busy}>Remove</button> : null}
        </div>
        <p className="hint">You can also drag a photo onto the picture. Best size: 16:9, e.g. 1600 × 900.</p>
        {err ? <p className="err">{err}</p> : null}
      </div>

      <div className="grid">
        <div className="field wide">
          <span>Type</span>
          <div className="chips" role="radiogroup">
            {cats.map(([v, l]) => (
              <button type="button" key={v} role="radio" aria-checked={draft.category === v} className={draft.category === v ? 'chip on' : 'chip'} onClick={() => set('category', v)}>{l}</button>
            ))}
          </div>
        </div>
        <label>Title (Georgian)<input value={draft.titleKa} onChange={(e) => set('titleKa', e.target.value)} /></label>
        <label>Title (English)<input value={draft.titleEn} onChange={(e) => set('titleEn', e.target.value)} /></label>
        <label>Short text (Georgian)<textarea rows={3} value={draft.summaryKa} onChange={(e) => set('summaryKa', e.target.value)} /></label>
        <label>Short text (English)<textarea rows={3} value={draft.summaryEn} onChange={(e) => set('summaryEn', e.target.value)} /></label>
        <label>Client<input value={draft.client} onChange={(e) => set('client', e.target.value)} placeholder="e.g. Radisson RED Tbilisi" /></label>
        <label>Date<input value={draft.date} onChange={(e) => set('date', e.target.value)} placeholder="YYYY-MM-DD" /></label>
        <label className="wide">Image link (optional)<input value={draft.image.startsWith('data:') ? '(uploaded image)' : draft.image} readOnly={draft.image.startsWith('data:')} onChange={(e) => set('image', e.target.value)} placeholder="https://…" /></label>
        <label className="check"><input type="checkbox" checked={draft.featured} onChange={(e) => set('featured', e.target.checked)} /> Favourite: show on the home page</label>
      </div>

      <div className="row end">
        <span className="hint">{kindName[draft.kind]}{draft.id ? ` · ${draft.id.slice(0, 40)}` : ''}</span>
        <button className="ghost" onClick={onCancel} disabled={busy}>Cancel</button>
        <button onClick={onSave} disabled={busy}>{busy ? 'Saving…' : draft.editing ? 'Save changes' : 'Save to site'}</button>
      </div>
    </div>
  );
}

export function AdminApp({ list, hidden, home }: { list: Item[]; hidden: { slug: string; title: string }[]; home: string[] }) {
  const [url, setUrl] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [edit, setEdit] = useState<Draft | null>(null);
  const [msg, setMsg] = useState('');
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [q, setQ] = useState('');
  const [busy, start] = useTransition();

  const lookup = () =>
    start(async () => {
      setMsg('');
      const r = await lookupAction(url);
      if ('error' in r) {
        setMsg(r.error);
        setDraft({ ...blank, url, id: url });
        return;
      }
      const title = r.title.trim();
      const summary = r.description.replace(/\s+/g, ' ').trim().slice(0, 220);
      setDraft({
        ...blank,
        titleKa: title,
        titleEn: isGeorgian(title) ? '' : title,
        summaryKa: summary,
        summaryEn: isGeorgian(summary) ? '' : summary,
        date: r.date || today(),
        category: guessCategory(`${title} ${r.description}`),
        kind: r.kind, id: r.id, url: r.url, image: r.image,
      });
      if (!title) setMsg('The link was read, but no title was found. Fill it in by hand.');
    });

  const save = (d: Draft, done: () => void) =>
    start(async () => {
      const r = await saveAction(d);
      if ('error' in r) return setMsg(r.error);
      setMsg(`Saved. It’s on the site now: /ka/work/${r.slug}`);
      done();
    });

  const shown = list.filter(
    (p) => (filter === 'all' || p.category === filter) &&
      (!q || `${p.title.en} ${p.title.ka} ${p.client}`.toLowerCase().includes(q.toLowerCase())),
  );
  const count = (c: Category) => list.filter((p) => p.category === c).length;
  const favs = home.map((s) => list.find((p) => p.slug === s)!).filter(Boolean);
  const setHome = (slugs: string[]) => start(async () => void (await homeAction(slugs)));
  const move = (i: number, by: number) => {
    const next = [...home];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    setHome(next);
  };
  const toggleFav = (slug: string) => setHome(home.includes(slug) ? home.filter((s) => s !== slug) : [...home, slug]);

  return (
    <>
      <section className="card">
        <h2>Add a project</h2>
        <p className="hint">Paste a YouTube, Instagram or Facebook link (or any page) and press Get info.</p>
        <div className="row">
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" onKeyDown={(e) => e.key === 'Enter' && url && lookup()} />
          <button onClick={lookup} disabled={!url || busy}>{busy && !draft ? 'Reading…' : 'Get info'}</button>
        </div>
        {msg && !edit ? <p className="msg">{msg}</p> : null}
        {draft ? (
          <DraftForm draft={draft} setDraft={setDraft} busy={busy} onCancel={() => setDraft(null)}
            onSave={() => save(draft, () => { setDraft(null); setUrl(''); })} />
        ) : null}
      </section>

      <section className="card">
        <h2>Home page favourites ({favs.length})</h2>
        <p className="hint">These are the projects in “Selected work” on the home page, in this order. The first one is shown big. Press ☆ next to any project below to add it. Six (or three, or nine) fills the grid best.</p>
        <ol className="list favs">
          {favs.map((p, i) => (
            <li key={p.slug}>
              {p.poster ? <img src={p.poster} alt="" /> : <span className="noimg" />}
              <div>
                <a href={`/en/work/${p.slug}`} target="_blank">{i + 1}. {p.title.en}</a>
                <small>{p.client} · {catName[p.category]}{i === 0 ? ' · big card' : ''}</small>
              </div>
              <div className="actions">
                <button className="ghost small" disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</button>
                <button className="ghost small" disabled={busy || i === favs.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</button>
                <button className="ghost small" disabled={busy} onClick={() => toggleFav(p.slug)}>Remove from home</button>
              </div>
            </li>
          ))}
          {!favs.length ? <li className="none">No favourites yet, so the home page shows no projects. Press ☆ next to a project below.</li> : null}
        </ol>
      </section>

      <section className="card">
        <h2>Projects on the site ({list.length})</h2>
        <div className="row filters">
          <div className="chips">
            <button type="button" className={filter === 'all' ? 'chip on' : 'chip'} onClick={() => setFilter('all')}>All {list.length}</button>
            {cats.map(([v, l]) => (
              <button type="button" key={v} className={filter === v ? 'chip on' : 'chip'} onClick={() => setFilter(v)}>{l} {count(v)}</button>
            ))}
          </div>
          <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" />
        </div>
        <ul className="list">
          {shown.map((p) => (
            <li key={p.slug} className={edit?.editing === p.slug ? 'open' : ''}>
              {p.poster ? <img src={p.poster} alt="" /> : <span className="noimg" />}
              <div>
                <a href={`/en/work/${p.slug}`} target="_blank">{p.title.en}</a>
                <small>
                  {p.client} · {p.date}
                  {p.builtIn ? (p.edited ? ' · edited here' : '') : ' · added here'}
                </small>
              </div>
              <div className="actions">
                <button type="button" className={home.includes(p.slug) ? 'star on' : 'star'} disabled={busy}
                  title={home.includes(p.slug) ? 'On the home page. Press to remove.' : 'Add to the home page'}
                  aria-pressed={home.includes(p.slug)} onClick={() => toggleFav(p.slug)}>
                  {home.includes(p.slug) ? '★' : '☆'}
                </button>
                <select
                  aria-label="Type"
                  value={p.category}
                  disabled={busy}
                  onChange={(e) => start(async () => void (await categoryAction(p.slug, e.target.value as Category)))}
                >
                  {cats.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <button className="ghost small" disabled={busy} onClick={() => { setMsg(''); setEdit(edit?.editing === p.slug ? null : toDraft(p)); }}>
                  {edit?.editing === p.slug ? 'Close' : 'Edit'}
                </button>
                {p.edited ? (
                  <button className="ghost small" disabled={busy} title="Go back to the original text and thumbnail"
                    onClick={() => confirm(`Undo your changes to “${p.title.en}”?`) && start(async () => void (await revertAction(p.slug)))}>
                    Undo changes
                  </button>
                ) : null}
                <button className="ghost small" disabled={busy}
                  onClick={() => confirm(`Remove “${p.title.en}” from the site?`) && start(async () => void (await removeAction(p.slug, p.builtIn)))}>
                  Remove
                </button>
              </div>
              {edit?.editing === p.slug ? (
                <div className="editor">
                  {msg ? <p className="msg">{msg}</p> : null}
                  <DraftForm draft={edit} setDraft={setEdit} busy={busy} onCancel={() => setEdit(null)} onSave={() => save(edit, () => setEdit(null))} />
                </div>
              ) : null}
            </li>
          ))}
          {!shown.length ? <li className="none">Nothing here.</li> : null}
        </ul>
        {hidden.length ? (
          <>
            <h3>Removed built-in projects</h3>
            <ul className="list">
              {hidden.map((p) => (
                <li key={p.slug}>
                  <span className="noimg" />
                  <div>{p.title}</div>
                  <button className="ghost small" disabled={busy} onClick={() => start(async () => void (await restoreAction(p.slug)))}>Restore</button>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        <p className="hint foot">Type: {cats.map(([v]) => catName[v]).join(', ')}. Changing it moves the project to that filter on the Work page.</p>
      </section>
    </>
  );
}
