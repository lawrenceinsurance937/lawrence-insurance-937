import type { Metadata } from "next";
import {
  ProductShell,
  SubpageHero,
  Section,
  CostTable,
  CarrierTable,
  LocalContext,
  AuthorByline,
  Faq,
  RelatedProducts,
} from "@/components/subpage";

export const metadata: Metadata = {
  title: "Whole Life Insurance in Dayton, OH | Lifelong Coverage + Cash Value | Antwan Lawrence",
  description:
    "Whole life insurance for Dayton families — coverage that never expires and builds cash value, with a locked-in rate for life. Independent agent Antwan Lawrence shops 30+ companies. Compare term vs whole life and get a free quote.",
  alternates: { canonical: "/whole-life-insurance" },
};

const carrierRows = [
  { carrier: "Ameritas", bestFor: "Strong cash-value growth + dividends", noExam: "Up to $1M simplified", issueAges: "0–85" },
  { carrier: "Mutual of Omaha", bestFor: "Living benefits + senior whole life", noExam: "Up to $300K simplified", issueAges: "45–85" },
  { carrier: "Foresters", bestFor: "Member benefits + participating policies", noExam: "Simplified issue", issueAges: "0–85" },
  { carrier: "Protective", bestFor: "Guaranteed permanent at competitive cost", noExam: "Varies", issueAges: "18–85" },
  { carrier: "North American", bestFor: "Permanent with flexible riders", noExam: "Varies", issueAges: "18–85" },
];

const faqs = [
  {
    q: "What is whole life insurance?",
    a: "Whole life is permanent life insurance — it never expires as long as you pay the premium, the premium is locked in and never increases, and part of every payment builds tax-deferred cash value you can borrow against. The death benefit is guaranteed and pays your family tax-free whenever you pass.",
  },
  {
    q: "How does the cash value work?",
    a: "A portion of each premium builds cash value that grows tax-deferred at a guaranteed rate (and may earn dividends with a participating carrier). Over time you can borrow against it or withdraw from it for emergencies, opportunities or retirement income. Loans reduce the death benefit until repaid.",
  },
  {
    q: "Whole life vs. term — which should I get?",
    a: "Term gives you the most coverage for the lowest cost over a set period — ideal for temporary needs like a mortgage or raising kids. Whole life costs more but lasts your entire life and builds cash value — ideal for permanent needs like final expenses, leaving a legacy, or estate planning. Many families use both: a large term policy for the temporary need and a smaller whole life policy for the lifelong one.",
  },
  {
    q: "Is whole life worth the higher premium?",
    a: "It depends on your goal. If you only need coverage for 20 years, term is usually the smarter buy. If you want guaranteed lifelong coverage, a locked rate, and a growing cash asset, whole life earns its cost. I'll give you the honest answer for your situation — not whatever pays the most.",
  },
  {
    q: "Do I need a medical exam for whole life?",
    a: "Often not. Many whole life policies — including final expense whole life for seniors — are simplified issue with just a few health questions. Larger permanent policies may require underwriting, and I'll lay out both paths so you can choose.",
  },
  {
    q: "Can I use whole life for my kids or grandkids?",
    a: "Yes. Whole life on a child locks in a low lifetime rate, guarantees their future insurability regardless of health, and builds cash value they can use for college or a first home. It's a popular way for Dayton grandparents to leave something lasting.",
  },
];

export default function WholeLifePage() {
  return (
    <ProductShell
      ctaHeading="Lifelong protection that also builds value. Let's see if it fits."
      ctaSub="No pressure — just an honest look at whether whole life is right for you."
    >
      <SubpageHero
        eyebrow="Whole Life · Dayton, OH"
        title="Coverage that never expires —"
        highlight="and builds cash value."
        answer="Whole life insurance is permanent coverage that lasts your entire life, with a premium that's locked in and never rises and a cash value that grows tax-deferred over time. The death benefit is guaranteed and pays your family tax-free. As an independent Dayton agent, I compare 30+ companies to find the strongest permanent policy for your goals and budget."
      />

      {/* HOW IT WORKS */}
      <Section
        tone="white"
        eyebrow="How it works"
        title={<>Three guarantees that <span className="text-navy">never change.</span></>}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "It never expires", b: "As long as premiums are paid, the policy stays in force for your whole life — there's no term to outlive." },
            { t: "Your rate is locked", b: "The premium is set when you start and never increases, no matter your age or health later." },
            { t: "It builds cash value", b: "Part of every payment grows tax-deferred. Borrow against it for emergencies, opportunities, or retirement." },
          ].map((c) => (
            <div key={c.t} className="rounded-xl2 border border-navy/10 bg-cream p-6 shadow-card">
              <h3 className="font-display text-xl font-bold text-navy">{c.t}</h3>
              <p className="mt-2 text-ink/70">{c.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TERM VS WHOLE COMPARISON */}
      <Section
        tone="cream"
        eyebrow="The honest comparison"
        title={<>Term vs. whole life — <span className="text-navy">side by side.</span></>}
        intro="There's no universally 'better' one — only the one that fits your goal. Here's the straight comparison I give every client."
      >
        <div className="overflow-hidden rounded-xl2 border border-navy/10 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-navy/[0.03] text-left">
                  {["", "Term life", "Whole life"].map((c) => (
                    <th key={c} className="px-5 py-3 font-display font-bold text-navy">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["How long it lasts", "A set term (10–30 yrs)", "Your entire life"],
                  ["Cost", "Lowest cost", "Higher — but level for life"],
                  ["Cash value", "None", "Builds tax-deferred"],
                  ["Premium over time", "Level during term, then rises", "Locked in, never rises"],
                  ["Best for", "Mortgage, income, raising kids", "Final expenses, legacy, estate planning"],
                ].map((r) => (
                  <tr key={r[0]} className="border-t border-navy/10">
                    <td className="px-5 py-3 font-semibold text-navy">{r[0]}</td>
                    <td className="px-5 py-3 text-ink/75">{r[1]}</td>
                    <td className="px-5 py-3 text-ink/75">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-5 text-ink/70">
          Many Dayton families do both — a large term policy to cover the mortgage and kids, plus a smaller whole life
          policy for lifelong needs. I'll help you find the right mix.
        </p>
      </Section>

      {/* COST */}
      <Section
        tone="white"
        eyebrow="What it costs"
        title={<>Whole life cost <span className="text-navy">by age.</span></>}
        intro="Whole life costs more than term because it lasts forever and builds value — but the rate is locked the day you start. Here's a realistic starting point for a healthy non-smoker."
      >
        <CostTable
          caption="Est. monthly cost — $50,000 whole life, healthy non-smoker"
          columns={["Age", "Female", "Male"]}
          rows={[
            ["30", "$58/mo", "$70/mo"],
            ["40", "$86/mo", "$104/mo"],
            ["50", "$135/mo", "$165/mo"],
            ["60", "$220/mo", "$270/mo"],
            ["70", "$390/mo", "$470/mo"],
          ]}
        />
      </Section>

      {/* CARRIERS */}
      <Section
        tone="cream"
        eyebrow="The independent advantage"
        title={<>I compare the permanent <span className="text-navy">carriers.</span></>}
        intro="Cash-value growth, dividends and guarantees vary a lot between carriers. I shop these and 30+ more to find the strongest permanent policy for your money."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL + BYLINE */}
      <Section tone="white" eyebrow="Local to the 937" title={<>For <span className="text-navy">Dayton families.</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton families should know"
            points={[
              <>Ohio's <strong>30-day free look</strong> lets you review a new whole life policy risk-free before it's final.</>,
              <>Whole life cash value is a <strong>tax-deferred asset</strong> you control — useful for retirement flexibility, not just a death benefit.</>,
              <>A small whole life policy on a child or grandchild locks a <strong>lifetime low rate</strong> and guarantees their future insurability.</>,
              <>Pairing term + whole life is often the most cost-effective plan — I'll build the mix around your real goals.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="cream" eyebrow="Quick answers" title={<>Whole life <span className="text-navy">questions, answered.</span></>}>
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/whole-life-insurance" />
        </div>
      </Section>
    </ProductShell>
  );
}
