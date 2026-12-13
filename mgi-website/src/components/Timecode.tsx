'use client';

import { useEffect, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');
// SMPTE-style HH:MM:SS:FF at 25 fps, counting from 01:00:00:00 like a broadcast tape.
const format = (ms: number) => {
  const frames = Math.floor(ms / 40);
  const ff = frames % 25;
  const s = Math.floor(frames / 25);
  return `${pad(1 + Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(ff)}`;
};

export function Timecode({ className }: { className?: string }) {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const id = window.setInterval(() => setMs(performance.now() - start), 40);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className={className} aria-hidden="true">
      {format(ms)}
    </span>
  );
}
