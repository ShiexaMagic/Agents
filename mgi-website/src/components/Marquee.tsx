import type { ReactNode } from 'react';

// An endless horizontal band. The second copy is hidden from assistive tech.
export function Marquee({
  items,
  className = '',
  reverse = false,
  separator,
  label,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: ReactNode;
  label?: string;
}) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={i}>
          <span>{item}</span>
          {separator ? <span className="marquee-sep" aria-hidden="true">{separator}</span> : null}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`} aria-label={label} role={label ? 'region' : undefined}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
