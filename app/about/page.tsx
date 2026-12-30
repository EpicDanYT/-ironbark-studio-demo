import type { Metadata } from 'next';
import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import PageHeader from '@/components/PageHeader';
import { founder, coaches, studioFacts, business } from '@/content/site';

export const metadata: Metadata = {
  title: `About — ${business.name}`,
  description: `${founder.name} opened Ironbark Studio in Marrickville in 2021. Reformer Pilates and strength coaching under one roof.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Built after a broken shoulder."
        intro={`${founder.name} hurt a shoulder in rowing, rebuilt on a reformer, then went back to the barbell. Ironbark is both, in one room.`}
        slot="founderPortrait"
        position="50% 15%"
      />

      <section className="grid gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 className="text-big">{founder.name}</h2>
          <p className="mt-4 font-display text-lg font-bold tracking-tight text-cobalt">{founder.role}</p>
        </div>
        <div>
          <div className="max-w-2xl space-y-6 text-xl leading-relaxed text-pine/85">
            {founder.story.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <h3 className="mt-14 text-heading">Qualifications</h3>
          <ul className="mt-5 border-t-2 border-pine">
            {founder.credentials.map((c) => <li key={c} className="border-b-2 border-pine py-3.5 text-lg">{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-pine text-chalk">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {studioFacts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end gap-3 px-5 py-12 sm:px-8 sm:py-16">
              <dt className="text-lg">{f.label}</dt>
              <dd className="font-display text-[clamp(3.5rem,8.5vw,8.5rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-chalk-bright">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid lg:grid-cols-[1fr_1.3fr]">
          <ImageSlot slot="aboutStudio" ratio="auto" position="50% 70%" className="h-[26rem] lg:h-full lg:min-h-[40rem]" />
          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
            <h2 className="text-big text-chalk-bright">Nowhere to hide.</h2>
            <div className="mt-8 max-w-xl space-y-5 text-xl leading-relaxed">
              <p>
                It was a joinery workshop for forty years, so the ceiling is high enough to press overhead and the floor
                is solid enough to drop a deadlift on.
              </p>
              <p>
                There are no mirrors on the lifting floor, no back row to disappear into, and no music loud enough to
                stop a coach talking to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-[1.3fr_1fr]">
        <div className="px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="text-big">On the floor with you</h2>
          <ul className="mt-12 border-t-2 border-pine">
            {coaches.map((c) => (
              <li key={c.name} className="grid gap-x-10 gap-y-3 border-b-2 border-pine py-8 md:grid-cols-[1fr_1.4fr]">
                <div>
                  <h3 className="text-heading">{c.name}</h3>
                  <p className="mt-1 font-display text-base font-bold tracking-tight text-cobalt">{c.role}</p>
                </div>
                <p className="text-lg text-pine/85">{c.bio}</p>
              </li>
            ))}
          </ul>
          <Link href="/book/" className="mt-10 inline-block bg-cobalt px-7 py-4 font-display text-base font-bold tracking-tight text-chalk-bright hover:bg-cobalt-deep">
            Ask for a spot
          </Link>
        </div>
        <ImageSlot slot="aboutCoaching" ratio="auto" position="60% 50%" className="h-[24rem] lg:h-full" />
      </section>
    </>
  );
}
