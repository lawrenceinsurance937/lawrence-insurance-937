import { CARRIERS } from "./site-data";

// Navy "I shop the names you trust" strip. Shared by homepage + subpages.
export default function Carriers() {
  return (
    <section className="bg-navy py-14 text-white">
      <div className="container-x text-center">
        <h2 className="font-display text-xl font-bold">I shop the names you trust.</h2>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {CARRIERS.map((c) => (
            <span key={c} className="font-display text-lg font-semibold text-white/60">{c}</span>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/50">…and 30+ more, so you always get a real comparison.</p>
      </div>
    </section>
  );
}
