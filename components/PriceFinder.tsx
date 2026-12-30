'use client';

import { useState } from 'react';
import { classPricing, membershipPricing } from '@/content/site';

const dollars = (price: string) => Number(price.replace(/\D/g, ''));

/** Cheapest way to train `n` times a week, worked out from the prices in content/site.ts. */
function cheapest(n: number) {
  const packs = classPricing.items.map((p) => ({ name: p.name, detail: p.detail, week: (dollars(p.price) / p.classes) * n }));
  const members = membershipPricing.items
    .filter((m) => m.perWeek >= n)
    .map((m) => ({ name: `${m.name} membership`, detail: m.detail, week: dollars(m.price) }));
  return [...packs, ...members].sort((a, b) => a.week - b.week)[0];
}

export default function PriceFinder() {
  const [n, setN] = useState(2);
  const best = cheapest(n);

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-end">
      <div>
        <h2 className="text-big text-chalk-bright">How often will you train?</h2>
        <div className="mt-10 grid max-w-xl grid-cols-5 gap-2" role="group" aria-label="Classes a week">
          {[1, 2, 3, 4, 5].map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={v === n}
              aria-label={`${v} a week`}
              onClick={() => setN(v)}
              className={`py-5 font-display text-3xl font-extrabold tracking-tight transition-colors sm:text-5xl ${
                v === n ? 'bg-chalk-bright text-pine' : 'bg-chalk/10 text-chalk hover:bg-chalk/20'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <p className="mt-4 text-lg text-chalk/80">classes a week</p>
      </div>
      <div aria-live="polite">
        <p className="font-display text-[clamp(5rem,13vw,12rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-chalk-bright">
          ${Math.round(best.week)}
        </p>
        <p className="mt-6 text-heading font-display font-extrabold text-chalk-bright">
          a week on the {best.name}
        </p>
        <p className="mt-3 max-w-lg text-lg text-chalk/80">
          That is about ${Math.round(best.week / n)} a class, and the cheapest way to do it. {best.detail}
        </p>
      </div>
    </div>
  );
}
