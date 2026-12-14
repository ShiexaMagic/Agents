'use client';

import { useEffect, useRef, useState } from 'react';

export type BankRow = { key: string; badge?: 'bog' | 'tbc' | 'person'; label: string; value: string };

/** Copies text, with a fallback for browsers without the Clipboard API. */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.setAttribute('readonly', '');
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t);
    t.select();
    t.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

function Badge({ bank }: { bank?: BankRow['badge'] }) {
  if (bank === 'bog' || bank === 'tbc')
    return (
      <span className={`bank-badge ${bank}`} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/banks/${bank}.png`} alt="" width={44} height={44} />
      </span>
    );
  if (bank === 'person')
    return (
      <span className="bank-badge id" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
      </span>
    );
  return <span className="bank-badge id" aria-hidden="true">ID</span>;
}

/** "Bank details" button that opens a list; tapping a row copies its value at once. */
export function BankDetails({ title, rows, hint, copiedText }: { title: string; rows: BankRow[]; hint: string; copiedText: string }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async (r: BankRow) => {
    if (!(await copy(r.value))) return;
    setDone(r.key);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(null), 1800);
  };

  return (
    <div className={`bank${open ? ' is-open' : ''}`}>
      <button type="button" className="btn btn-ghost bank-toggle" aria-expanded={open} aria-controls="bank-list" onClick={() => setOpen(!open)}>
        {title} <span className="bank-caret" aria-hidden="true">▾</span>
      </button>
      <div id="bank-list" className="bank-list" hidden={!open}>
        <p className="bank-hint">{hint}</p>
        <ul>
          {rows.map((r) => (
            <li key={r.key}>
              <button type="button" className={done === r.key ? 'is-done' : ''} onClick={() => onCopy(r)} aria-label={`${r.label}: ${r.value}`}>
                <Badge bank={r.badge} />
                <span className="bank-text">
                  <small>{done === r.key ? copiedText : r.label}</small>
                  <b>{r.value}</b>
                </span>
                <span className="bank-state" aria-live="polite">{done === r.key ? '✓' : <CopyIcon />}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}
