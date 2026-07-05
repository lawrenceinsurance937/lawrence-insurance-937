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
  title: "Final Expense & Burial Insurance in Dayton, OH | No Exam, Ages 50–85 | Antwan Lawrence",
  description:
    "Final expense and burial insurance for Dayton seniors — cover funeral costs without a medical exam. Independent agent Antwan Lawrence shops 30+ companies. See Ohio funeral costs, cost by age 50–85, and get a free quote.",
  alternates: { canonical: "/final-expense-insurance" },
};

const carrierRows = [
  { carrier: "Mutual of Omaha", bestFor: "Simplified-issue, day-one full coverage (healthy)", noExam: "Yes — health questions only", issueAges: "45–85" },
  { carrier: "Foresters", bestFor: "Member benefits + competitive senior rates", noExam: "Yes — simplified issue", issueAges: "50–85" },
  { carrier: "TruStage", bestFor: "Guaranteed acceptance (no health questions)", noExam: "Yes — guaranteed issue", issueAges: "45–80" },
  { carrier: "Ethos", bestFor: "Fast online application", noExam: "Yes — simplified issue", issueAges: "50–85" },
  { carrier: "Ameritas", bestFor: "Whole life with cash value", noExam: "Yes — simplified issue", issueAges: "45–85" },
];

const faqs = [
  {
    q: "How much does a funeral cost in Ohio?",
    a: "A traditional burial with a viewing in Ohio runs roughly $8,000–$9,000, and a cremation with a service is commonly around $6,000 — before cemetery, headstone or unexpected costs. Final expense insurance is designed to cover exactly these bills so your family isn't paying out of pocket while grieving.",
  },
  {
    q: "What is final expense insurance?",
    a: "It's a small whole life policy — usually $5,000 to $25,000 — built to cover funeral, burial or cremation costs and any small debts you leave behind. It never expires as long as premiums are paid, builds a little cash value, and the benefit pays your family tax-free.",
  },
  {
    q: "Do I need a medical exam for burial insurance?",
    a: "No. Final expense is no-exam by design. Most policies use simplified issue — a few yes/no health questions — and approval is often the same day. If your health rules out simplified issue, guaranteed-issue coverage with no health questions at all is still available.",
  },
  {
    q: "What's the difference between simplified issue and guaranteed issue?",
    a: "Simplified issue asks a few health questions; if you pass, your full benefit is available from day one and the rate is lower. Guaranteed issue asks NO health questions and can't be declined, but it carries a 2-year waiting period — if you pass away from natural causes in the first two years, the policy refunds your premiums plus interest rather than the full benefit (accidental death is covered immediately). I'll always try to qualify you for simplified issue first because it's better coverage at a better price.",
  },
  {
    q: "Can I be turned down for final expense insurance?",
    a: "You might be declined for a simplified-issue policy if you have serious recent health issues — but you can't be turned down for a guaranteed-issue policy. Being declined once does not mean you can't get covered. There's almost always an option.",
  },
  {
    q: "Will my rate or coverage ever change?",
    a: "No. With whole life final expense, your premium is locked in for life and your coverage amount never decreases. As long as you pay the premium, the policy stays in force and the benefit is guaranteed.",
  },
];

export default function FinalExpensePage() {
  return (
    <ProductShell
      ctaHeading="Take this worry off your family's plate. It's simpler than you think."
      ctaSub="No exam. Locked-in rate for life. A free quote takes a few minutes."
    >
      <SubpageHero
        eyebrow="Final Expense / Burial · Dayton, OH"
        title="Cover your funeral so your family"
        highlight="doesn't have to."
        answer="Final expense insurance is a small, no-exam whole life policy — usually $5,000 to $25,000 — that pays your family a tax-free benefit to cover funeral, burial or cremation costs. There's no medical exam, the rate is locked in for life, and most Dayton seniors are approved with just a few health questions. If your health is a concern, guaranteed-acceptance coverage with no health questions is still available."
        trust={["⭐ 4.9 on Google", "🛡️ Licensed in Ohio", "🤝 No medical exam", "🔒 Rate locked for life"]}
      />

      {/* OHIO FUNERAL COSTS */}
      <Section
        tone="white"
        eyebrow="The real numbers"
        title={<>What a funeral actually costs <span className="text-navy">in Ohio.</span></>}
        intro="Most families underestimate this — and the bill lands within days, long before any estate is settled. Final expense coverage is sized to meet it head-on."
      >
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { stat: "~$8,280", label: "Traditional burial with viewing (Ohio)" },
            { stat: "~$6,120", label: "Cremation with a service (Ohio)" },
            { stat: "$5K–$25K", label: "Typical final expense coverage" },
          ].map((c) => (
            <div key={c.label} className="rounded-xl2 border border-navy/10 bg-cream p-6 text-center shadow-card">
              <p className="font-display text-3xl font-extrabold text-navy">{c.stat}</p>
              <p className="mt-2 text-sm text-ink/65">{c.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-ink/50">
          Ohio funeral cost figures are area estimates and vary by provider and choices made. Cemetery plots, headstones
          and vaults are often additional.
        </p>
      </Section>

      {/* TWO TIERS */}
      <Section
        tone="cream"
        eyebrow="Two ways to qualify"
        title={<>Simplified issue vs. <span className="text-navy">guaranteed issue.</span></>}
        intro="These are two distinct products. I'll always try to get you the better one (simplified issue) first — but it's important you understand both, especially the waiting period on guaranteed issue."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl2 border-2 border-teal bg-teal/5 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-600">Simplified issue — try this first</p>
            <h3 className="mt-2 font-display text-xl font-bold text-navy">Full coverage from day one</h3>
            <ul className="mt-3 space-y-2 text-ink/75">
              <li>✓ A few health questions, no exam</li>
              <li>✓ Lower premium for the same benefit</li>
              <li>✓ Full death benefit available immediately</li>
              <li>✓ Best for most reasonably healthy applicants</li>
            </ul>
          </div>
          <div className="rounded-xl2 border border-navy/10 bg-white p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-600">Guaranteed issue — the safety net</p>
            <h3 className="mt-2 font-display text-xl font-bold text-navy">No health questions, can't be declined</h3>
            <ul className="mt-3 space-y-2 text-ink/75">
              <li>✓ No health questions at all — guaranteed approval</li>
              <li>⚠️ <strong>2-year waiting period:</strong> death from natural causes in the first 2 years refunds premiums + interest, not the full benefit</li>
              <li>✓ Accidental death is covered from day one</li>
              <li>✓ For those with serious health issues or prior declines</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* COST BY AGE — MALE/FEMALE */}
      <Section
        tone="white"
        eyebrow="What it costs"
        title={<>Final expense cost <span className="text-navy">by age.</span></>}
        intro="Whole life final expense locks your rate in for life — it never goes up. Here's a realistic starting point for simplified-issue coverage by age and gender."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <CostTable
            caption="Est. monthly cost — $10,000 whole life, non-tobacco"
            columns={["Age", "Female", "Male"]}
            rows={[
              ["50", "$33/mo", "$41/mo"],
              ["55", "$39/mo", "$50/mo"],
              ["60", "$48/mo", "$62/mo"],
              ["65", "$60/mo", "$80/mo"],
              ["70", "$82/mo", "$110/mo"],
              ["75", "$116/mo", "$156/mo"],
              ["80", "$165/mo", "$220/mo"],
              ["85", "$232/mo", "$300/mo"],
            ]}
          />
          <CostTable
            caption="Est. monthly cost — $20,000 whole life, non-tobacco"
            columns={["Age", "Female", "Male"]}
            rows={[
              ["50", "$62/mo", "$78/mo"],
              ["55", "$74/mo", "$96/mo"],
              ["60", "$92/mo", "$120/mo"],
              ["65", "$116/mo", "$156/mo"],
              ["70", "$160/mo", "$216/mo"],
              ["75", "$228/mo", "$308/mo"],
              ["80", "$326/mo", "$436/mo"],
              ["85", "$460/mo", "$596/mo"],
            ]}
          />
        </div>
      </Section>

      {/* CARRIERS */}
      <Section
        tone="cream"
        eyebrow="The independent advantage"
        title={<>I shop the senior-friendly <span className="text-navy">carriers.</span></>}
        intro="Final expense carriers each have their own health-question quirks — a condition one declines, another accepts at a standard rate. I know which is which, and I shop them for you."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL + BYLINE */}
      <Section tone="white" eyebrow="Local to the 937" title={<>For <span className="text-navy">Dayton seniors and families.</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton-area seniors should know"
            points={[
              <>Ohio's <strong>30-day free look</strong> lets you review the policy risk-free before it's final (Ohio Dept. of Insurance).</>,
              <>A traditional Dayton-area funeral runs <strong>~$8,000+</strong> — the benefit goes straight to your family, tax-free, to pay it.</>,
              <>Your family receives <strong>cash</strong>, not a pre-paid plan tied to one funeral home — they choose how to use it.</>,
              <>Coverage is available across the 937 — <strong>Dayton, Kettering, Huber Heights, Springfield</strong> and beyond — with no exam.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="cream" eyebrow="Quick answers" title={<>Final expense <span className="text-navy">questions, answered.</span></>}>
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/final-expense-insurance" />
        </div>
      </Section>
    </ProductShell>
  );
}
