import Link from 'next/link';
import DayPicker from '@/components/DayPicker';
import ImageSlot from '@/components/ImageSlot';
import Reveal from '@/components/Reveal';
import SixWeeks from '@/components/SixWeeks';
import { business, classTypes, differences, hours, intro } from '@/content/site';

export default function Home() {
  return (
    <>
      {/* Hero: the headline fills the screen, with the studio set into the middle line */}
      <section className="overflow-hidden bg-cobalt text-chalk-bright">
        <div className="px-5 pb-12 pt-8 sm:px-8 sm:pb-14">
          <h1 className="hero-type">
            <span className="block">Strength</span>
            <span className="flex items-center gap-[0.14em]">
              takes
              <span className="hero-photo reveal reveal-2" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/hero-studio.webp" alt="" className="h-full w-full object-cover" />
              </span>
            </span>
            <span className="block text-right">its time.</span>
          </h1>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-2xl text-xl leading-relaxed">
              Reformer Pilates and strength training in {business.suburb}, for people who want to be training in
              thirty years, not just the next thirty days.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/book/" className="bg-chalk-bright px-7 py-4 font-display text-base font-bold tracking-tight text-pine hover:bg-chalk">
                Ask for a spot
              </Link>
              <Link href="/classes/" className="border border-chalk-bright/60 px-7 py-4 font-display text-base font-bold tracking-tight hover:border-chalk-bright hover:bg-cobalt-deep">
                See the timetable
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The six-week block */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="max-w-4xl text-big">Week six is harder than week one.</h2>
          <p className="max-w-md text-lg text-pine/80 lg:justify-self-end">{differences[2].body}</p>
        </div>
        <SixWeeks />
      </section>

      {/* Classes, as one long list */}
      <section className="border-t-2 border-pine">
        <h2 className="sr-only">Classes</h2>
        <ul>
          {classTypes.map((c) => (
            <li key={c.id} className="border-b-2 border-pine">
              <Link
                href="/classes/"
                className="group grid gap-x-10 gap-y-3 px-5 py-7 transition-colors duration-200 hover:bg-pine hover:text-chalk-bright focus-visible:bg-pine focus-visible:text-chalk-bright sm:px-8 lg:grid-cols-[1.35fr_1fr_9rem] lg:items-center lg:py-8"
              >
                <h3 className="text-row transition-transform duration-300 lg:group-hover:translate-x-4">{c.name}</h3>
                <p className="max-w-xl text-base leading-relaxed">{c.summary}</p>
                <p className="font-display text-base font-bold tracking-tight lg:text-right">
                  {c.length}
                  <span className="ml-3 lg:ml-0 lg:block">{c.cap}</span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* A day at the studio */}
      <section className="bg-pine text-chalk">
        <div className="grid lg:grid-cols-2">
          <ImageSlot slot="classesHeader" ratio="auto" className="min-h-[20rem] lg:h-full" />
          <div className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
            <h2 className="mb-10 text-title text-chalk-bright">What&apos;s on today?</h2>
            <DayPicker />
          </div>
        </div>
      </section>

      {/* How it is coached */}
      <section className="grid items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <h2 className="text-big">{differences[1].heading}</h2>
          </Reveal>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-pine/85">{differences[1].body}</p>
          <h3 className="mt-10 text-heading">{differences[0].heading}</h3>
          <p className="mt-3 max-w-xl text-lg text-pine/85">{differences[0].body}</p>
        </div>
        <ImageSlot slot="homeReformer" ratio="4 / 5" className="w-full" />
      </section>

      {/* First offer and hours */}
      <section className="bg-cobalt text-chalk-bright">
        <div className="grid gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="price-type">{intro.price}</p>
            <h2 className="mt-6 text-title">{intro.name}.</h2>
            <p className="mt-5 max-w-lg text-lg">{intro.detail}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/book/" className="bg-chalk-bright px-7 py-4 font-display text-base font-bold tracking-tight text-pine hover:bg-chalk">
                Ask for a spot
              </Link>
              <Link href="/pricing/" className="border border-chalk-bright/60 px-7 py-4 font-display text-base font-bold tracking-tight hover:border-chalk-bright hover:bg-cobalt-deep">
                See all prices
              </Link>
            </div>
          </div>
          <div>
            <h2 className="text-heading">Open</h2>
            <dl className="mt-5">
              {hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-8 border-b border-chalk-bright/30 py-3 text-lg">
                  <dt>{h.days}</dt>
                  <dd>{h.open}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
