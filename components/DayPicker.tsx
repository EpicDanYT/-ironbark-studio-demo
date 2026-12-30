'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { schedule, classTypes } from '@/content/site';

const byId = Object.fromEntries(classTypes.map((c) => [c.id, c]));

/** The timetable one day at a time. Opens on today. */
export default function DayPicker() {
  const [index, setIndex] = useState(0);

  // Set after loading: the page is built ahead of time, so it can't know the day.
  useEffect(() => setIndex((new Date().getDay() + 6) % 7), []);

  const day = schedule[index];

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 sm:gap-2" role="group" aria-label="Choose a day">
        {schedule.map((d, i) => (
          <button
            key={d.day}
            type="button"
            aria-pressed={i === index}
            aria-label={d.day}
            onClick={() => setIndex(i)}
            className={`py-3 font-display text-sm font-bold tracking-tight transition-colors sm:py-4 sm:text-lg ${
              i === index ? 'bg-chalk-bright text-pine' : 'bg-chalk/10 text-chalk hover:bg-chalk/20'
            }`}
          >
            {d.day.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="mt-8 lg:min-h-[27rem]" aria-live="polite">
        <h3 className="sr-only">{day.day}</h3>
        <ul>
          {day.sessions.map((s) => (
            <li
              key={`${day.day}-${s.time}`}
              className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 border-b border-chalk/15 py-4 sm:grid-cols-[8rem_1fr_auto]"
            >
              <span className="font-display text-lg font-bold tracking-tight tabular-nums text-sky sm:text-2xl">{s.time}</span>
              <span className="font-display text-lg font-bold tracking-tight text-chalk-bright sm:text-2xl">{byId[s.type].name}</span>
              <span className="col-start-2 text-base text-chalk/80 sm:col-start-3">with {s.coach}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/book/" className="bg-cobalt px-7 py-4 font-display text-base font-bold tracking-tight text-chalk-bright hover:bg-cobalt-deep">
          Ask for a spot
        </Link>
        <Link href="/classes/" className="border border-chalk/40 px-7 py-4 font-display text-base font-bold tracking-tight text-chalk hover:border-chalk">
          See the full week
        </Link>
      </div>
    </div>
  );
}
