// Shown above every page, so nobody mistakes this demo for a real business.
export default function DemoBar() {
  return (
    <p className="bg-pine-deep px-5 py-2.5 text-center font-display text-sm font-semibold tracking-tight text-chalk">
      Demo website. This business is made up.{' '}
      <a href="https://www.voltion.com.au/contact/" className="underline underline-offset-4 hover:no-underline">
        Get your own from Voltion
      </a>
    </p>
  );
}
