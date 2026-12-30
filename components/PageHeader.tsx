import ImageSlot from './ImageSlot';
import type { imageSlots } from '@/content/site';

/** Full-width page opener. With a `slot`, the photo runs to the edge of the screen. */
export default function PageHeader({
  title,
  intro,
  slot,
  position,
  children,
}: {
  title: string;
  intro?: string;
  slot?: keyof typeof imageSlots;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={`bg-cobalt text-chalk-bright ${slot ? 'grid lg:grid-cols-[1.35fr_1fr]' : ''}`}>
      <div className="flex flex-col justify-end px-5 pb-14 pt-16 sm:px-8 sm:pb-16 lg:min-h-[34rem] lg:pt-24">
        <h1 className="max-w-[12ch] text-display">{title}</h1>
        {intro && <p className="mt-8 max-w-2xl text-xl leading-relaxed">{intro}</p>}
        {children}
      </div>
      {slot && <ImageSlot slot={slot} ratio="auto" position={position} className="h-[22rem] lg:h-full" />}
    </section>
  );
}
