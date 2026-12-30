import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import EnquiryForm from '@/components/EnquiryForm';
import { booking, business, intro } from '@/content/site';

export const metadata: Metadata = {
  title: `Book — ${business.name}`,
  description:
    'Ask for a spot in a class at Ironbark Studio, or send a question first.',
};

export default function BookPage() {
  return (
    <>
      <PageHeader
        title="Pick a class. Ask for a spot."
        intro={`Send a request and a coach replies ${booking.enquiryResponseTime} to say whether there is room.`}
        slot="bookHeader"
        position="50% 25%"
      >
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#enquiry" className="bg-chalk-bright px-7 py-4 font-display text-base font-bold tracking-tight text-pine hover:bg-chalk">
            Ask for a spot
          </a>
          <Link href="/classes/" className="border border-chalk-bright/60 px-7 py-4 font-display text-base font-bold tracking-tight hover:border-chalk-bright hover:bg-cobalt-deep">
            See the timetable
          </Link>
        </div>
      </PageHeader>

      {/* ------------------------------------------------ Path two: enquiry form */}
      <section id="enquiry" className="scroll-mt-24">
        <div className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <Reveal>
              <h2 className="text-big">Your request</h2>
              <p className="mt-6 text-lg text-pine/80">
                Name the class and time you want, or just ask a question. A coach reads every one of these and replies{' '}
                {booking.enquiryResponseTime} — no sales call, no membership pitch.
              </p>

              <h3 className="mt-10 font-display text-base font-bold tracking-tight">
                Worth asking about
              </h3>
              <ul className="mt-4 space-y-3 text-pine/75">
                <li>An injury, a recent surgery, or something a physio has told you to avoid.</li>
                <li>Which class to start with if you have never used a reformer.</li>
                <li>Training through pregnancy or returning after birth.</li>
                <li>Whether a pack or a membership makes more sense for how often you can come.</li>
                <li>1:1 or semi-private sessions and when a coach has time free.</li>
              </ul>

              <p className="mt-10 text-pine/75">
                You can also call{' '}
                <a href={business.phoneHref} className="text-cobalt underline underline-offset-4">
                  {business.phone}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${business.email}`}
                  className="text-cobalt underline underline-offset-4"
                >
                  {business.email}
                </a>
                .
              </p>
            </Reveal>

            <Reveal delayMs={100} className="bg-stone p-7 sm:p-10">
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-pine text-chalk">
        <dl className="grid gap-12 px-5 py-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            ['First time here', `Ask for “${intro.name}” (${intro.price}) in your message. Arrive ten minutes early and a coach will set you up.`],
            ['Paying', 'Nothing is charged on this website. You pay at the studio, before your first class.'],
            ['Changing your mind', `Cancel more than ${booking.cancellationHours} hours before and the credit goes back to your account. Later than that, the class is used.`],
            ['Class full', booking.waitlistNote],
          ].map(([q, text]) => (
            <div key={q}>
              <dt className="font-display text-heading font-extrabold text-chalk-bright">{q}</dt>
              <dd className="mt-3 text-lg text-chalk/85">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
