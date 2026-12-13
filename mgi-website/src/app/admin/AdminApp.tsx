'use client';

import { useState, useTransition } from 'react';
import type { Category } from '@/lib/content';
import { lookupAction, removeAction, restoreAction, saveAction, type Draft } from './actions';

type Item = { slug: string; title: string; titleKa: string; date: string; client: string; poster: string; builtIn: boolean };
const cats: [Category, string][] = [['commercial', 'Commercial'], ['event', 'Event'], ['live', 'Live stream'], ['backstage', 'Backstage']];
const today = () => new Date().toISOString().slice(0, 10);
const blank: Draft = { slug: '', titleKa: '', titleEn: '', summaryKa: '', summaryEn: '', client: '', date: today(), category: 'commercial', featured: false, kind: 'link', id: '', url: '', image: '' };

function guessCategory(text: string): Category {
  const t = text.toLowerCase();
  if (/live|stream|ლაივ|პირდაპირ|ტრანსლაცი/.test(t)) return 'live';
  if (/backstage|bts|ბექსთეიჯ/.test(t)) return 'backstage';
  if (/festival|fest|graduation|show|cup|championship|ფესტივალ|გამოსაშვებ|ჩემპიონატ|თასი/.test(t)) return 'event';
  return 'commercial';
}
const isGeorgian = (s: string) => /[Ⴀ-ჿ]/.test(s);

export function AdminApp({ list, hidden }: { list: Item[]; hidden: { slug: string; title: string }[] }) {
  const [url, setUrl] = useState('');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, start] = useTransition();
  const set = (k: keyof Draft, v: string | boolean) => setDraft((d) => (d ? { ...d, [k]: v } : d));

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

  const save = () =>
    start(async () => {
      if (!draft) return;
      const r = await saveAction(draft);
      if ('error' in r) return setMsg(r.error);
      setMsg(`Saved. It’s on the site now: /ka/work/${r.slug}`);
      setDraft(null);
      setUrl('');
    });

  return (
    <>
      <section className="card">
        <h2>Add a project</h2>
        <p className="hint">Paste a YouTube, Instagram or Facebook link (or any page) and press Get info.</p>
        <div className="row">
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" onKeyDown={(e) => e.key === 'Enter' && url && lookup()} />
          <button onClick={lookup} disabled={!url || busy}>{busy && !draft ? 'Reading…' : 'Get info'}</button>
        </div>
        {msg ? <p className="msg">{msg}</p> : null}

        {draft ? (
          <div className="draft">
            {draft.image ? <img src={draft.image} alt="" className="thumb" /> : <div className="thumb empty">No image</div>}
            <div className="grid">
              <label>Title (Georgian)<input value={draft.titleKa} onChange={(e) => set('titleKa', e.target.value)} /></label>
              <label>Title (English)<input value={draft.titleEn} onChange={(e) => set('titleEn', e.target.value)} /></label>
              <label>Short text (Georgian)<textarea rows={3} value={draft.summaryKa} onChange={(e) => set('summaryKa', e.target.value)} /></label>
              <label>Short text (English)<textarea rows={3} value={draft.summaryEn} onChange={(e) => set('summaryEn', e.target.value)} /></label>
              <label>Client<input value={draft.client} onChange={(e) => set('client', e.target.value)} placeholder="e.g. Radisson RED Tbilisi" /></label>
              <label>Date<input value={draft.date} onChange={(e) => set('date', e.target.value)} placeholder="YYYY-MM-DD" /></label>
              <label>Type
                <select value={draft.category} onChange={(e) => set('category', e.target.value)}>
                  {cats.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
              <label>Image link (optional)<input value={draft.image} onChange={(e) => set('image', e.target.value)} /></label>
              <label className="check"><input type="checkbox" checked={draft.featured} onChange={(e) => set('featured', e.target.checked)} /> Show on the home page (selected work)</label>
            </div>
            <div className="row end">
              <span className="hint">{({ youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', link: 'Link' } as const)[draft.kind]} · {draft.id.slice(0, 40)}</span>
              <button className="ghost" onClick={() => setDraft(null)} disabled={busy}>Cancel</button>
              <button onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save to site'}</button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="card">
        <h2>Projects on the site ({list.length})</h2>
        <ul className="list">
          {list.map((p) => (
            <li key={p.slug}>
              {p.poster ? <img src={p.poster} alt="" /> : <span className="noimg" />}
              <div>
                <a href={`/en/work/${p.slug}`} target="_blank">{p.title}</a>
                <small>{p.client} · {p.date}{p.builtIn ? '' : ' · added here'}</small>
              </div>
              <button
                className="ghost small"
                disabled={busy}
                onClick={() => confirm(`Remove “${p.title}” from the site?`) && start(async () => void (await removeAction(p.slug, p.builtIn)))}
              >
                Remove
              </button>
            </li>
          ))}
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
      </section>
    </>
  );
}
