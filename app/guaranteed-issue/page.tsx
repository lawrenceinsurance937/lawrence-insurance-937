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
  title: "Guaranteed Issue Life Insurance in Dayton, OH | No Health Questions | Antwan Lawrence",
  description:
    "Guaranteed issue life insurance for Dayton — no health questions, no exam, no one is declined. Been turned down before? You still have options. Independent agent Antwan Lawrence explains the 2-year waiting period and shops 30+ companies.",
  alternates: { canonical: "/guaranteed-issue" },
};

const carrierRows = [
  { carrier: "TruStage", bestFor: "Guaranteed acceptance, simple application", noExam: "Yes — no health questions", issueAges: "45–80" },
  { carrier: "Mutual of Omaha", bestFor: "Established guaranteed whole life", noExam: "Yes — no health questions", issueAges: "45–85" },
  { carrier: "Foresters", bestFor: "Guaranteed issue + member benefits", noExam: "Yes — no health questions", issueAges: "50–85" },
  { carrier: "Ethos", bestFor: "Fast online guaranteed-issue application", noExam: "Yes — no health questions", issueAges: "50–85" },
];

const faqs = [
  {
    q: "What is guaranteed issue life insurance?",
    a: "Guaranteed issue (also called guaranteed acceptance) is a whole life policy with no medical exam and no health questions — you cannot be turned down for health reasons. It's built for people who've been declined elsewhere or have serious health conditions. Coverage amounts are smaller (typically $5,000–$25,000) and it's designed mainly to cover final expenses.",
  },
  {
    q: "How does the 2-year waiting period work?",
    a: "Because the insurer asks no health questions, guaranteed issue policies include a graded death benefit, or 2-year waiting period. If you pass away from natural causes within the first two years, the policy refunds all the premiums you paid plus interest (often around 10%) rather than the full benefit. After two years — and from day one for accidental death — the full death benefit is paid. It's the trade-off for guaranteed approval.",
  },
  {
    q: "I've been declined before — can I still get covered?",
    a: "Almost certainly yes. Being declined for one policy does not mean you're uninsurable. First, I'll try to qualify you for a simplified-issue policy (better coverage, no waiting period) with a carrier that's friendlier to your condition — many declines are carrier-specific. If that's not possible, guaranteed issue ensures you can still get covered. There's almost always an option.",
  },
  {
    q: "Should I choose guaranteed issue or simplified issue?",
    a: "Always try simplified issue first if your health allows it — it has no waiting period, full day-one coverage, and a lower premium. Guaranteed issue is the right choice only when health questions would get you declined. My job is to find out which one you qualify for, and I'll always steer you to the better option.",
  },
  {
    q: "How much guaranteed issue coverage can I get?",
    a: "Most guaranteed-issue policies offer $5,000 to $25,000 — enough to cover a funeral, burial or cremation and small final bills. The exact maximum depends on the carrier and your age. We'll size it to your funeral and final-expense needs.",
  },
  {
    q: "Will my premium ever go up?",
    a: "No. Guaranteed issue is whole life — your premium is locked in for life and never increases, your coverage never decreases, and the policy never expires as long as premiums are paid.",
  },
];

export default function GuaranteedIssuePage() {
  return (
    <ProductShell
      ctaHeading="Declined before? You still have options. Let's find yours."
      ctaSub="No health questions, no exam, no one is turned down. A quick call is all it takes."
    >
      <SubpageHero
        eyebrow="Guaranteed Issue · Dayton, OH"
        title="No health questions. No exam."
        highlight="No one is declined."
        answer="Guaranteed issue life insurance is whole life coverage with no medical exam and no health questions — you cannot be turned down for your health. It's built for people who've been declined before or have serious health conditions. Note the trade-off: a 2-year waiting period applies, so full benefits for natural death begin after two years (accidental death is covered immediately). I'll always try to qualify you for better coverage first."
        trust={["🛡️ Licensed in Ohio", "✓ No health questions", "🤝 Can't be declined", "🔒 Rate locked for life"]}
      />

      {/* DECLINED ANGLE */}
      <Section
        tone="white"
        eyebrow="If you've been turned down"
        title={<>One decline doesn't mean <span className="text-navy">you're uninsurable.</span></>}
        intro="Most declines are carrier-specific — a condition one company won't touch, another rates as standard. Here's the order I work through for you."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "1", t: "Re-shop simplified issue", b: "First I find a carrier friendlier to your specific condition. Many 'declines' get approved elsewhere with full day-one coverage." },
            { n: "2", t: "Check graded / modified plans", b: "If full simplified issue isn't available, a graded-benefit policy may still beat guaranteed issue on price and terms." },
            { n: "3", t: "Guaranteed issue safety net", b: "If health questions would decline you, guaranteed acceptance ensures you still get covered — no questions asked." },
          ].map((s) => (
            <div key={s.n} className="relative rounded-xl2 bg-navy p-7 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-white">{s.n}</span>
              <h3 className="mt-5 font-display text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-white/75">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* WAITING PERIOD EXPLAINER */}
      <Section
        tone="cream"
        eyebrow="Be informed"
        title={<>Understand the <span className="text-navy">2-year waiting period.</span></>}
        intro="This is the single most important thing to know before buying guaranteed issue. I explain it plainly so there are no surprises for your family."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl2 border border-navy/10 bg-white p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wide text-gold-600">Years 1–2 — natural death</p>
            <p className="mt-2 text-ink/75">If you pass away from natural causes (illness) in the first two years, the policy refunds <strong>all premiums paid plus interest</strong> (often ~10%) — not the full benefit. This is the trade-off for zero health questions.</p>
          </div>
          <div className="rounded-xl2 border-2 border-teal bg-teal/5 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-600">Day one & after year 2</p>
            <p className="mt-2 text-navy"><strong>Accidental death is covered in full from day one.</strong> And after the 2-year mark, the full death benefit is paid for any cause — for life, at a rate that never increases.</p>
          </div>
        </div>
      </Section>

      {/* COST */}
      <Section
        tone="white"
        eyebrow="What it costs"
        title={<>Guaranteed issue cost <span className="text-navy">by age.</span></>}
        intro="Rates are higher than simplified issue (no health screening), but locked in for life. Here's a realistic starting point."
      >
        <CostTable
          caption="Est. monthly cost — guaranteed issue whole life, unisex starting points"
          columns={["Age", "$10,000", "$15,000", "$25,000"]}
          rows={[
            ["50", "$56/mo", "$82/mo", "$135/mo"],
            ["55", "$66/mo", "$97/mo", "$160/mo"],
            ["60", "$80/mo", "$118/mo", "$195/mo"],
            ["65", "$98/mo", "$145/mo", "$240/mo"],
            ["70", "$128/mo", "$190/mo", "$315/mo"],
            ["75", "$170/mo", "$253/mo", "$420/mo"],
            ["80", "$228/mo", "$340/mo", "$565/mo"],
          ]}
        />
      </Section>

      {/* CARRIERS */}
      <Section
        tone="cream"
        eyebrow="The independent advantage"
        title={<>I compare the guaranteed-acceptance <span className="text-navy">carriers.</span></>}
        intro="Even guaranteed issue is priced differently by carrier. I shop these and 30+ more so your guaranteed coverage costs as little as possible."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL + BYLINE */}
      <Section tone="white" eyebrow="Local to the 937" title={<>For <span className="text-navy">Dayton families.</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton-area applicants should know"
            points={[
              <>Ohio's <strong>30-day free look</strong> lets you cancel a new policy for a full refund if it's not right (Ohio Dept. of Insurance).</>,
              <>The 2-year graded benefit is <strong>standard and regulated</strong> on guaranteed issue — any honest agent will explain it the same way.</>,
              <>I won't sell you guaranteed issue if you qualify for something better — I'll <strong>re-shop your health</strong> across 30+ carriers first.</>,
              <>Available throughout the 937 with no exam — <strong>Dayton, Kettering, Huber Heights, Springfield</strong> and beyond.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="cream" eyebrow="Quick answers" title={<>Guaranteed issue <span className="text-navy">questions, answered.</span></>}>
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/guaranteed-issue" />
        </div>
      </Section>
    </ProductShell>
  );
}
