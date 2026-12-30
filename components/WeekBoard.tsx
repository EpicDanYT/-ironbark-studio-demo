'use client';

import { useState } from 'react';
import { schedule, classTypes, classColours } from '@/content/site';

const byId = Object.fromEntries(classTypes.map((c) => [c.id, c]));
const onTimetable = classTypes.filter((c) => schedule.some((d) => d.sessions.some((s) => s.type === c.id)));

/** The whole week as coloured blocks. Choosing a class leaves only that class. */
export default function WeekBoard() {
  const [only, setOnly] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Show one class">
        {[{ id: null, name: 'Everything' }, ...onTimetable].map((c) => (
          <button
            key={c.name}
            type="button"
            aria-pressed={only === c.id}
            onClick={() => setOnly(c.id)}
            className={`border-2 px-5 py-3 font-display text-base font-bold tracking-tight transition-colors ${
              only === c.id ? 'border-pine bg-pine text-chalk-bright' : 'border-pine hover:bg-chalk-bright'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-x-2 gap-y-10 lg:grid-cols-7">
        {schedule.map((day) => {
          const count = day.sessions.filter((s) => !only || s.type === only).length;
          return (
            <section key={day.day}>
              <h3 className="border-t-2 border-pine pt-3 text-heading">{day.day}</h3>
              <ul className="mt-4 space-y-2">
                {day.sessions.map((s) => (
                  <li
                    key={s.time}
                    className={`grid grid-cols-[5.5rem_1fr] gap-x-4 px-4 py-3.5 font-display font-bold tracking-tight lg:block lg:min-h-[7.75rem] ${classColours[s.type]} ${
                      only && s.type !== only ? 'hidden lg:invisible lg:block' : ''
                    }`}
                  >
                    <span className="block text-base tabular-nums">{s.time}</span>
                    <span>
                      <span className="block text-lg leading-tight lg:mt-1">{byId[s.type].name}</span>
                      <span className="mt-1 block font-body text-base font-normal tracking-normal">with {s.coach}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {count === 0 && <p className="mt-2 lg:hidden">Not on this day.</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
