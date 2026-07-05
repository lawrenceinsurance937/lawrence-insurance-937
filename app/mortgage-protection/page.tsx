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
  title: "Mortgage Protection Insurance in Dayton, OH | Keep Your Home | Antwan Lawrence",
  description:
    "Mortgage protection insurance for Dayton homeowners — pay off the house if you pass away, so your family keeps their home. No medical exam for most. Independent agent shopping 30+ companies. Free quote.",
  alternates: { canonical: "/mortgage-protection" },
};

const carrierRows = [
  { carrier: "Banner Life", bestFor: "Lowest-cost level term to match a 15–30 yr mortgage", noExam: "Up to $2M (healthy applicants)", issueAges: "20–75" },
  { carrier: "Protective", bestFor: "Long terms + flexible riders", noExam: "Up to $1M", issueAges: "18–75" },
  { carrier: "Ethos", bestFor: "Fast 100% online, same-day decision", noExam: "Up to $2M", issueAges: "20–65" },
  { carrier: "Mutual of Omaha", bestFor: "Living benefits (terminal/chronic illness)", noExam: "Up to $300K simplified", issueAges: "18–80" },
  { carrier: "North American", bestFor: "Return-of-premium options", noExam: "Varies", issueAges: "18–75" },
];

const faqs = [
  {
    q: "Is mortgage protection insurance the same as PMI?",
    a: "No. PMI (private mortgage insurance) protects your lender if you stop paying — it does nothing for your family. Mortgage protection is life insurance that pays your family a tax-free benefit they can use to pay off the mortgage if you pass away. You own the policy, not the bank.",
  },
  {
    q: "Do I have to buy mortgage protection through my lender?",
    a: "No, and you usually shouldn't. Lender-offered policies are often 'decreasing term' tied to your loan balance and can cost more. As an independent agent I shop 30+ companies for a level-benefit policy you own and control — often for less.",
  },
  {
    q: "Do I need a medical exam for mortgage protection in Ohio?",
    a: "Usually not. Most of my Dayton clients qualify for no-exam coverage approved with a few health questions, often in minutes. Larger loan amounts or certain health histories may need more underwriting — I'll tell you up front.",
  },
  {
    q: "How much mortgage protection coverage do I need?",
    a: "A simple starting point is your remaining mortgage balance, plus a cushion for taxes, insurance and a few months of expenses. Many Dayton families also add enough to cover income replacement. We'll land on the right number together — no pressure.",
  },
  {
    q: "What happens to the policy if I sell or refinance my home?",
    a: "Because you own the policy (not the bank), it stays with you. If you sell, you keep the coverage. If you refinance, you can keep the same policy or we can right-size it to your new balance and term.",
  },
  {
    q: "Can I get mortgage protection if I'm a new homeowner?",
    a: "Yes — that's the most common time to get it. Closing on a home in Kettering, Beavercreek or anywhere in the 937 is the ideal moment to lock in a low rate while you're young and healthy. Coverage can be in place within days.",
  },
];

export default function MortgageProtectionPage() {
  return (
    <ProductShell
      ctaHeading="Protect the home your family loves. Let's make it simple."
      ctaSub="Free quote, no exam for most policies, no pressure. It takes about 10 minutes."
    >
      <SubpageHero
        eyebrow="Mortgage Protection · Dayton, OH"
        title="If something happens to you, your family keeps"
        highlight="the house."
        answer="Mortgage protection insurance is life insurance that pays off your home loan if you pass away — so your family can stay in their house instead of scrambling to make payments. Most Dayton homeowners qualify with no medical exam, and because I'm independent I shop 30+ companies to find the lowest rate for your loan, age and health."
      />

      {/* WHAT IT IS + PMI DIFFERENCE */}
      <Section
        tone="white"
        eyebrow="The basics"
        title={<>What mortgage protection insurance <span className="text-navy">actually is.</span></>}
        intro="It's not a bank product and it's not PMI. It's a life insurance policy you own, sized to your mortgage, that pays your family a tax-free benefit so they can keep the home if you're gone."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl2 border border-navy/10 bg-cream p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-ink/40">PMI (private mortgage insurance)</p>
            <p className="mt-2 text-ink/75">Required by the lender when you put less than 20% down. It protects <strong>the bank</strong> if you default. Your family gets nothing. You can't choose it and you can't keep it.</p>
          </div>
          <div className="rounded-xl2 border-2 border-teal bg-teal/5 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-teal-600">Mortgage protection (life insurance)</p>
            <p className="mt-2 text-navy">Protects <strong>your family</strong>. If you pass away, it pays a tax-free benefit they can use to pay off the mortgage and stay in the home. You own it, control it, and keep it if you move or refinance.</p>
          </div>
        </div>
      </Section>

      {/* COST TABLES */}
      <Section
        tone="cream"
        eyebrow="What it costs"
        title={<>Mortgage protection cost <span className="text-navy">by loan size and age.</span></>}
        intro="Mortgage protection is priced like level term life — the younger and healthier you are, the less it costs to cover the whole loan. Here's a realistic starting point for a healthy non-smoker in the Dayton area."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <CostTable
            caption="Est. monthly cost — 30-year level coverage, healthy non-smoker"
            columns={["Age", "$150,000", "$250,000", "$400,000"]}
            rows={[
              ["30", "$18/mo", "$26/mo", "$38/mo"],
              ["35", "$20/mo", "$30/mo", "$44/mo"],
              ["40", "$26/mo", "$40/mo", "$60/mo"],
              ["45", "$38/mo", "$58/mo", "$88/mo"],
              ["50", "$56/mo", "$88/mo", "$135/mo"],
            ]}
          />
          <CostTable
            caption="Est. monthly cost — 20-year level coverage, healthy non-smoker"
            columns={["Age", "$150,000", "$250,000", "$400,000"]}
            rows={[
              ["30", "$15/mo", "$21/mo", "$31/mo"],
              ["35", "$16/mo", "$24/mo", "$35/mo"],
              ["40", "$20/mo", "$30/mo", "$45/mo"],
              ["45", "$29/mo", "$44/mo", "$66/mo"],
              ["50", "$42/mo", "$65/mo", "$98/mo"],
            ]}
          />
        </div>
        <p className="mt-5 text-ink/70">
          Smokers, larger loans, or certain health histories run higher — but that's exactly where shopping 30+ carriers
          pays off. One company's decline or rate-up is another company's standard rate. That's the whole point of using
          an independent agent.
        </p>
      </Section>

      {/* CARRIER COMPARISON */}
      <Section
        tone="white"
        eyebrow="The independent advantage"
        title={<>I shop these carriers <span className="text-navy">so you don't have to.</span></>}
        intro="A captive agent quotes one company. I compare these (and 30+ more) to match the right carrier to your loan, age and health — same coverage, often a noticeably better price."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL CONTEXT + BYLINE */}
      <Section
        tone="cream"
        eyebrow="Local to the 937"
        title={<>Built for <span className="text-navy">Dayton homeowners.</span></>}
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton-area homeowners should know"
            points={[
              <>Ohio gives you a <strong>30-day free look</strong> on new life policies (Ohio Dept. of Insurance) — review your coverage risk-free before it's final.</>,
              <>Closing on a home in <strong>Kettering, Beavercreek, Centerville or Huber Heights</strong>? That's the ideal moment to lock a low rate while you're young and healthy.</>,
              <>Your policy is <strong>independent of your lender</strong> — refinance or sell anywhere in the 937 and your coverage goes with you.</>,
              <>A level-benefit policy stays the same even as your mortgage balance drops — so the extra can become income or final-expense protection for your family.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section
        id="faq"
        tone="white"
        eyebrow="Quick answers"
        title={<>Mortgage protection <span className="text-navy">questions, answered.</span></>}
      >
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/mortgage-protection" />
        </div>
      </Section>
    </ProductShell>
  );
}
