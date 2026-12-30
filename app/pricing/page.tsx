import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import PriceFinder from '@/components/PriceFinder';
import { intro, classPricing, membershipPricing, ptPricing, business } from '@/content/site';

export const metadata: Metadata = {
  title: `Pricing — ${business.name}`,
  description: 'Class packs, memberships and personal training rates at Ironbark Studio.',
};

const dollars = (price: string) => Number(price.replace(/\D/g, ''));
const casual = dollars(classPricing.items[0].price);

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Train more, pay less each." intro="Every pack and membership works on the whole timetable. There is no joining fee." />

      <section className="bg-pine px-5 py-20 text-chalk sm:px-8 sm:py-28">
        <PriceFinder />
      </section>

      {/* Packs: the bar is the cost of one class, so it shrinks as the pack grows */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="text-big">{classPricing.heading}</h2>
        <p className="mt-6 max-w-2xl text-xl text-pine/85">The longer the bar, the more each class costs you.</p>
        <ul className="mt-12 space-y-2">
          {classPricing.items.map((p) => {
            const each = dollars(p.price) / p.classes;
            return (
              <li key={p.name} className="grid items-center gap-x-8 gap-y-2 border-t-2 border-pine py-5 lg:grid-cols-[1fr_2fr]">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-heading">{p.name}</h3>
                  <p className="font-display text-heading font-extrabold">{p.price}</p>
                </div>
                <div>
                  <p className="flex h-16 items-center bg-cobalt px-5 font-display text-xl font-extrabold tracking-tight text-chalk-bright" style={{ width: `${(each / casual) * 100}%` }}>
                    ${each} a class
                  </p>
                  {p.classes > 1 && <p className="mt-2 text-base text-pine/80">{p.detail.split('. ')[1]}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section>
        <div className="border-t-2 border-pine px-5 py-14 sm:px-8 sm:py-16">
          <h2 className="text-big">{membershipPricing.heading}</h2>
          <p className="mt-6 max-w-2xl text-xl text-pine/85">{membershipPricing.note}</p>
        </div>
        <ul className="grid md:grid-cols-3">
          {membershipPricing.items.map((m, i) => (
            <li key={m.name} className={`flex min-h-[26rem] flex-col justify-between gap-10 px-5 py-10 sm:px-8 ${['bg-sky text-pine', 'bg-cobalt text-chalk-bright', 'bg-pine text-chalk-bright'][i]}`}>
              <h3 className="text-row">{m.name}</h3>
              <div>
                <p className="font-display text-[clamp(4.5rem,9vw,8.5rem)] font-extrabold leading-[0.85] tracking-[-0.05em]">{m.price}</p>
                <p className="mt-3 font-display text-lg font-bold tracking-tight">{m.period}</p>
                <p className="mt-4 max-w-sm text-lg">{m.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-12 bg-stone px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-big">{ptPricing.heading}</h2>
          <p className="mt-6 max-w-md text-xl text-pine/85">{ptPricing.note}</p>
        </div>
        <ul className="border-t-2 border-pine">
          {ptPricing.items.map((p) => (
            <li key={p.name} className="grid grid-cols-[1fr_auto] gap-x-8 gap-y-2 border-b-2 border-pine py-6">
              <h3 className="text-heading">{p.name}</h3>
              <p className="font-display text-heading font-extrabold">{p.price}</p>
              <p className="max-w-lg text-lg text-pine/80">{p.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cobalt px-5 py-20 text-chalk-bright sm:px-8 sm:py-24">
        <h2 className="text-big">Not sure? Start with {intro.price}.</h2>
        <p className="mt-6 max-w-xl text-xl">{intro.name}. {intro.detail}</p>
        <Link href="/book/" className="mt-9 inline-block bg-chalk-bright px-7 py-4 font-display text-base font-bold tracking-tight text-pine hover:bg-chalk">
          Ask for a spot
        </Link>
      </section>
    </>
  );
}
