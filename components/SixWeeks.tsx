'use client';

import { useEffect, useRef, useState } from 'react';
import { block } from '@/content/site';

/** A training block drawn as six bars that load up when they scroll into view. */
export default function SixWeeks() {
  const ref = useRef<HTMLOListElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLoaded(true);
        io.disconnect();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className="grid gap-2 md:h-[30rem] md:grid-cols-6 md:items-end md:gap-3">
      {block.map((note, i) => {
        const share = `${34 + i * 13.2}%`;
        return (
          <li key={note} className="relative md:flex md:h-full md:items-end">
            <div
              className={`six-bar flex min-h-[4.75rem] flex-col justify-center bg-cobalt px-4 py-3 text-chalk-bright md:justify-between md:p-5 ${loaded ? 'is-loaded' : ''}`}
              style={{ '--share': share, '--wait': `${i * 110}ms` } as React.CSSProperties}
            >
              <span className="font-display text-sm font-bold tracking-tight">Week {i + 1}</span>
              <span className="font-display text-base font-bold leading-tight tracking-tight md:text-lg">{note}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
