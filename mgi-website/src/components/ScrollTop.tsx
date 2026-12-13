'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** Opens every new page at the top. Back and Forward keep the browser's own scroll position. */
export function ScrollTop() {
  const path = usePathname();
  const first = useRef(true);
  const back = useRef(false);

  useEffect(() => {
    const onPop = () => { back.current = true; };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (back.current) { back.current = false; return; }
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [path]);

  return null;
}
