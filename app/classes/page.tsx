import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import WeekBoard from '@/components/WeekBoard';
import { classTypes, classColours, scheduleNote, business } from '@/content/site';

export const metadata: Metadata = {
  title: `Classes — ${business.name}`,
  description: 'The full weekly timetable at Ironbark Studio: reformer, strength and mobility classes.',
};

export default function ClassesPage() {
  return (
    <>
      <PageHeader
        title="Six ways to train."
        intro="Pick the class that suits the day you are having. Every pack and membership works on every class in the timetable."
        slot="classesHeader"
        position="42% 50%"
      />

      <section className="bg-stone px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="mb-10 text-big">The week</h2>
        <WeekBoard />
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
          <Link href="/book/" className="bg-cobalt px-7 py-4 font-display text-base font-bold tracking-tight text-chalk-bright hover:bg-cobalt-deep">
            Ask for a spot
          </Link>
          <p className="max-w-2xl text-pine/80">{scheduleNote}</p>
        </div>
      </section>

      {/* One full-width tile per class, in the same colours as the week above */}
      <section>
        <h2 className="sr-only">What each class is</h2>
        <ul className="grid md:grid-cols-2">
          {classTypes.map((c) => (
            <li key={c.id} className={`flex min-h-[24rem] flex-col justify-between gap-12 px-5 py-10 sm:px-8 sm:py-12 ${classColours[c.id] ?? (c.id === 'semi-private' ? 'bg-sage text-pine' : 'bg-bark text-pine')}`}>
              <h3 className="text-row">{c.name}</h3>
              <div>
                <p className="max-w-xl text-xl leading-relaxed">{c.summary}</p>
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1 font-display text-base font-bold tracking-tight">
                  <span>{c.length}</span>
                  <span>{c.cap}</span>
                  <span>{c.level.split(' — ')[0]}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
