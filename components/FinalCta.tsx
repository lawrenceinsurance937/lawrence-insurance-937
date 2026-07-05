import { PHONE_DISPLAY, PHONE_HREF } from "./site-data";

// Navy closing CTA band. `heading`/`sub` let subpages tailor the line.
export default function FinalCta({
  heading = "Your family deserves to be protected. Let's make it simple.",
  sub = "Free quote, no exam for most policies, no pressure. It takes about 10 minutes.",
}: {
  heading?: string;
  sub?: string;
}) {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="container-x text-center">
        <h2 className="h-display mx-auto max-w-2xl text-3xl sm:text-4xl">{heading}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{sub}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#quote" className="btn-white">
            Get My Free Quote <span className="cta-ico">→</span>
          </a>
          <a href={`tel:${PHONE_HREF}`} className="btn-ghost">Call or Text {PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>
  );
}
