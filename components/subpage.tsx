import QuoteWidget from "@/components/QuoteWidget";
import MobileBar from "@/components/MobileBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Carriers from "@/components/Carriers";
import FinalCta from "@/components/FinalCta";
import { PHONE_DISPLAY, PHONE_HREF, PRODUCTS } from "@/components/site-data";

/** Page chrome shared by every product subpage: solid header + mobile bar on
 *  top, carriers strip + final CTA + footer on the bottom. */
export function ProductShell({
  children,
  ctaHeading,
  ctaSub,
}: {
  children: React.ReactNode;
  ctaHeading?: string;
  ctaSub?: string;
}) {
  return (
    <main className="pb-16 lg:pb-0">
      <MobileBar />
      <SiteHeader variant="solid" />
      {children}
      <Carriers />
      <FinalCta heading={ctaHeading} sub={ctaSub} />
      <SiteFooter />
    </main>
  );
}

/* ────────────────────────────────────────────────────────────────────────
   Reusable product-subpage building blocks. Every product page composes
   these to hit the subpage-seo-spec.md structural bar:
   answer-first hero · cost-by-age tables · carrier comparison · Ohio local
   context · E-E-A-T byline · FAQ + FAQPage schema · quote CTA.
   ──────────────────────────────────────────────────────────────────────── */

/** Answer-first hero. `answer` MUST be the 1–3 sentence (~30–60 word) plain
 *  answer AI engines sample — keep it first and direct. */
export function SubpageHero({
  eyebrow,
  title,
  highlight,
  answer,
  trust = ["⭐ 4.9 on Google", "🛡️ Licensed in Ohio", "🤝 30+ carriers shopped", "⚡ No-exam options"],
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  answer: string;
  trust?: string[];
}) {
  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-navy/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h-display mt-5 text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-5xl">
            {title} {highlight && <span className="ink-circle">{highlight}</span>}
          </h1>
          {/* answer-first intro — the part AI answer engines quote */}
          <p className="mt-6 max-w-xl text-lg text-ink/75">{answer}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="btn-gold">
              Get My Free Quote <span className="cta-ico">→</span>
            </a>
            <a href={`tel:${PHONE_HREF}`} className="btn-outline">
              Call or Text {PHONE_DISPLAY} <span className="cta-ico">→</span>
            </a>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/55">
            {trust.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div id="quote" className="scroll-mt-24">
          <QuoteWidget />
        </div>
      </div>
    </section>
  );
}

/** Section shell with alternating background + optional eyebrow/heading/intro. */
export function Section({
  id,
  tone = "white",
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  tone?: "white" | "cream";
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 ${tone === "cream" ? "bg-cream" : "bg-white"}`}>
      <div className="container-x">
        {(eyebrow || title || intro) && (
          <div className="max-w-2xl">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">{title}</h2>}
            {intro && <p className="mt-4 text-lg text-ink/70">{intro}</p>}
          </div>
        )}
        <div className={eyebrow || title || intro ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

/** Dense cost-by-age (or cost-by-loan) table. Compliance: caption frames every
 *  number as "starting at / subject to underwriting", never a guaranteed price. */
export function CostTable({
  caption,
  columns,
  rows,
  footnote = "Sample monthly rates for illustration — starting points only, subject to health, carrier and underwriting. Your real quote may be lower. Not a guarantee of coverage or price.",
}: {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
  footnote?: string;
}) {
  return (
    <figure className="overflow-hidden rounded-xl2 border border-navy/10 bg-white shadow-card">
      <figcaption className="border-b border-navy/10 bg-cream px-5 py-3 text-sm font-semibold text-navy">{caption}</figcaption>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-navy/[0.03] text-left">
              {columns.map((c) => (
                <th key={c} className="px-5 py-3 font-display font-bold text-navy">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-navy/10">
                {r.map((cell, j) => (
                  <td key={j} className={`px-5 py-3 ${j === 0 ? "font-semibold text-navy" : "text-ink/75"}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-5 py-3 text-xs text-ink/50">{footnote}</p>
    </figure>
  );
}

/** Multi-carrier comparison table — our independent advantage + a ranking signal. */
export function CarrierTable({
  rows,
}: {
  rows: { carrier: string; bestFor: string; noExam: string; issueAges: string }[];
}) {
  return (
    <figure className="overflow-hidden rounded-xl2 border border-navy/10 bg-white shadow-card">
      <figcaption className="border-b border-navy/10 bg-cream px-5 py-3 text-sm font-semibold text-navy">
        A sample of the A-rated carriers I shop for this coverage
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-navy/[0.03] text-left">
              {["Carrier", "Best for", "No-exam option", "Typical issue ages"].map((c) => (
                <th key={c} className="px-5 py-3 font-display font-bold text-navy">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.carrier} className="border-t border-navy/10">
                <td className="px-5 py-3 font-semibold text-navy">{r.carrier}</td>
                <td className="px-5 py-3 text-ink/75">{r.bestFor}</td>
                <td className="px-5 py-3 text-ink/75">{r.noExam}</td>
                <td className="px-5 py-3 text-ink/75">{r.issueAges}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-5 py-3 text-xs text-ink/50">
        Representative shelf — I shop 30+ companies and match the carrier to your age, health and budget. Availability
        and underwriting vary.
      </p>
    </figure>
  );
}

/** Ohio / Dayton local-context block (E-E-A-T + local relevance). */
export function LocalContext({ title, points }: { title: string; points: React.ReactNode[] }) {
  return (
    <div className="rounded-xl2 border border-navy/10 bg-cream p-7 shadow-card">
      <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
      <ul className="mt-4 space-y-3">
        {points.map((p, i) => (
          <li key={i} className="flex gap-3 text-ink/75">
            <span className="mt-1 text-teal-600">📍</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** E-E-A-T author byline — Antwan + credentials + OH license on every page. */
export function AuthorByline({ reviewed = "June 2026" }: { reviewed?: string }) {
  return (
    <div className="flex items-start gap-4 rounded-xl2 border border-navy/10 bg-white p-6 shadow-card">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-extrabold text-white">AL</span>
      <div>
        <p className="font-display text-lg font-bold text-navy">Reviewed by Antwan Lawrence</p>
        <p className="mt-1 text-sm text-ink/70">
          Independent life insurance agent · Licensed in Ohio · Serving Dayton &amp; the 937. Antwan is
          appointed with 30+ A-rated carriers and specializes in no-exam coverage for local families.
        </p>
        <p className="mt-2 text-xs text-ink/50">
          Last reviewed {reviewed}. Questions? Call or text{" "}
          <a href={`tel:${PHONE_HREF}`} className="font-semibold text-teal-600">{PHONE_DISPLAY}</a>.
        </p>
      </div>
    </div>
  );
}

/** FAQ accordion + FAQPage JSON-LD (parsed by Google + consumed by AI/AEO). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="divide-y divide-navy/10 rounded-xl2 border border-navy/10 bg-white">
        {items.map((f) => (
          <details key={f.q} className="group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-bold text-navy">
              {f.q}
              <span className="ml-4 text-gold transition group-open:rotate-45">＋</span>
            </summary>
            <p className="mt-3 text-ink/70">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

/** Internal links to the other product pages (SEO + navigation). */
export function RelatedProducts({ exclude }: { exclude: string }) {
  const others = PRODUCTS.filter((p) => p.href !== exclude);
  return (
    <div className="flex flex-wrap gap-3">
      {others.map((p) => (
        <a
          key={p.href}
          href={p.href}
          className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy/40 hover:bg-navy/[0.03]"
        >
          {p.title} →
        </a>
      ))}
    </div>
  );
}
