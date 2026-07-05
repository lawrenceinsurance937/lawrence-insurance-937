import type { Metadata } from "next";
import {
  ProductShell,
  SubpageHero,
  Section,
  CarrierTable,
  LocalContext,
  AuthorByline,
  Faq,
  RelatedProducts,
} from "@/components/subpage";

export const metadata: Metadata = {
  title: "IUL & Cash Value Life Insurance in Dayton, OH | Tax-Advantaged Growth | Antwan Lawrence",
  description:
    "Indexed universal life (IUL) and cash value life insurance for Dayton — tax-advantaged growth, living benefits, and lifelong coverage. Independent agent Antwan Lawrence gives the honest pros and cons and shops 30+ companies.",
  alternates: { canonical: "/iul-cash-value" },
};

const carrierRows = [
  { carrier: "North American", bestFor: "Strong index options + uncapped strategies", noExam: "Accelerated underwriting (healthy)", issueAges: "0–80" },
  { carrier: "Ameritas", bestFor: "Low-cost IUL with flexible funding", noExam: "Up to $1M accelerated", issueAges: "0–85" },
  { carrier: "Protective", bestFor: "Competitive guarantees + riders", noExam: "Varies", issueAges: "18–85" },
  { carrier: "Mutual of Omaha", bestFor: "IUL with living-benefit riders", noExam: "Up to $300K simplified", issueAges: "18–85" },
];

const faqs = [
  {
    q: "What is indexed universal life (IUL)?",
    a: "IUL is permanent life insurance with a cash value account that earns interest tied to a market index (like the S&P 500), subject to a cap on the upside and a floor (typically 0%) that protects you from market losses. It offers lifelong coverage, flexible premiums, tax-deferred growth, and tax-free access to cash value through policy loans when structured properly.",
  },
  {
    q: "How is the cash value 'tax-advantaged'?",
    a: "Cash value grows tax-deferred, and you can access it tax-free through policy loans rather than withdrawals — a strategy some use to supplement retirement income. The death benefit also passes to your family income-tax-free. Proper structuring and funding matter a lot here, which is why this isn't a product to buy off a website.",
  },
  {
    q: "What's the catch with IUL?",
    a: "IUL is the most complex life product and isn't right for everyone. Gains are capped, the 0% floor doesn't include fees (so a flat year can still cost you), policy costs rise as you age, and illustrations can be over-optimistic. It only works well when it's properly funded and held long-term. Underfunded or oversold IULs disappoint people — which is exactly why I walk through the real numbers honestly before recommending one.",
  },
  {
    q: "Is IUL a good investment?",
    a: "IUL is insurance first, not a pure investment. For someone who has already maxed out tax-advantaged retirement accounts (401k, IRA), wants permanent coverage, and can fund it consistently for the long haul, it can be a smart tax-diversification tool. For someone who mainly needs affordable protection, term life is almost always the better buy. I'll tell you which camp you're in.",
  },
  {
    q: "Do I need a medical exam for IUL?",
    a: "Often not. Many carriers offer accelerated underwriting for healthy applicants up to certain amounts — a decision in days with no exam. Larger or older-age policies may require full underwriting.",
  },
  {
    q: "What are living benefits?",
    a: "Most modern IUL and cash value policies include accelerated death benefit riders — if you're diagnosed with a qualifying terminal, chronic or critical illness, you can access part of your death benefit while you're still living to help with care or expenses. It's life insurance that can help you, not just your survivors.",
  },
];

export default function IulPage() {
  return (
    <ProductShell
      ctaHeading="Curious whether IUL fits your plan? Let's run the real numbers."
      ctaSub="No hype, no pressure — just an honest look at whether it makes sense for you."
    >
      <SubpageHero
        eyebrow="IUL / Cash Value · Dayton, OH"
        title="Lifelong coverage that grows"
        highlight="tax-advantaged cash."
        answer="Indexed universal life (IUL) is permanent life insurance with a cash value account that grows tax-deferred, tied to a market index with a 0% floor that protects against losses. It offers lifelong coverage, living benefits, and tax-free access to cash value when structured right. It's also the most complex life product — so I'll give you the honest pros and cons before recommending it, and shop 30+ carriers if it fits."
        trust={["🛡️ Licensed in Ohio", "📈 Tax-advantaged growth", "🤝 30+ carriers shopped", "🧾 Honest, no-hype advice"]}
      />

      {/* HOW IT WORKS */}
      <Section
        tone="white"
        eyebrow="How it works"
        title={<>Protection, growth, and <span className="text-navy">a 0% floor.</span></>}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "Index-linked growth", b: "Cash value earns interest tied to an index like the S&P 500 — up to a cap in strong years." },
            { t: "Downside floor", b: "A guaranteed floor (typically 0%) means a bad market year won't post a negative return to your index credits." },
            { t: "Living benefits", b: "Access part of the death benefit early if you face a qualifying terminal, chronic or critical illness." },
          ].map((c) => (
            <div key={c.t} className="rounded-xl2 border border-navy/10 bg-cream p-6 shadow-card">
              <h3 className="font-display text-xl font-bold text-navy">{c.t}</h3>
              <p className="mt-2 text-ink/70">{c.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* IS IT RIGHT FOR YOU — honest */}
      <Section
        tone="cream"
        eyebrow="The honest answer"
        title={<>Is IUL actually <span className="text-navy">right for you?</span></>}
        intro="IUL is powerful but oversold. I'd rather lose the sale than put you in the wrong product. Here's the straight talk."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl2 border-2 border-teal bg-teal/5 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-600">IUL can make sense if you…</p>
            <ul className="mt-3 space-y-2 text-navy">
              <li>✓ Already max out your 401(k) / IRA and want more tax-advantaged room</li>
              <li>✓ Want permanent coverage <em>and</em> a cash component</li>
              <li>✓ Can fund it consistently for 10–20+ years</li>
              <li>✓ Value living benefits and tax diversification</li>
            </ul>
          </div>
          <div className="rounded-xl2 border border-navy/10 bg-white p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-600">Term is probably better if you…</p>
            <ul className="mt-3 space-y-2 text-ink/75">
              <li>• Mainly need affordable protection for a set period</li>
              <li>• Haven't maxed your retirement accounts yet</li>
              <li>• Can't commit to consistent long-term funding</li>
              <li>• Want the simplest, lowest-cost coverage</li>
            </ul>
          </div>
        </div>
        <p className="mt-5 text-ink/70">
          If term is the smarter move for you, that's exactly what I'll say. Check out{" "}
          <a href="/term-life-insurance" className="font-semibold text-teal-600">no-exam term life</a> — it's where most
          Dayton families should start.
        </p>
      </Section>

      {/* CARRIERS */}
      <Section
        tone="white"
        eyebrow="The independent advantage"
        title={<>IUL design varies wildly — <span className="text-navy">I compare it.</span></>}
        intro="Caps, floors, fees and loan provisions differ dramatically between carriers, and small differences compound over decades. I shop these and 30+ more and read the fine print for you."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL + BYLINE */}
      <Section tone="cream" eyebrow="Local to the 937" title={<>For <span className="text-navy">Dayton savers and families.</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton-area buyers should know"
            points={[
              <>Ohio's <strong>30-day free look</strong> lets you review an IUL policy and its illustration risk-free before it's final.</>,
              <>Ask any agent for a <strong>conservative illustration</strong>, not just the rosy one — I show you both so expectations are realistic.</>,
              <>IUL works best as a <strong>long-term, fully-funded</strong> plan — I won't recommend it if your situation doesn't support that.</>,
              <>Available across the 937, often with <strong>accelerated (no-exam) underwriting</strong> for healthy applicants.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="white" eyebrow="Quick answers" title={<>IUL & cash value <span className="text-navy">questions, answered.</span></>}>
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/iul-cash-value" />
        </div>
      </Section>
    </ProductShell>
  );
}
