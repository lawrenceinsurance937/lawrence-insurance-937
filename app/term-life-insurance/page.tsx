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
  title: "No-Exam Term Life Insurance in Dayton, OH | Covered in ~10 Minutes | Antwan Lawrence",
  description:
    "Term life insurance for Dayton families — big coverage, low cost, no medical exam for most. Independent agent Antwan Lawrence shops 30+ companies. See cost by age 25–55 and get a free quote in about 10 minutes.",
  alternates: { canonical: "/term-life-insurance" },
};

const carrierRows = [
  { carrier: "Banner Life", bestFor: "Lowest-cost 10–30 yr level term", noExam: "Up to $2M (healthy)", issueAges: "20–75" },
  { carrier: "Protective", bestFor: "Long terms + competitive rates", noExam: "Up to $1M", issueAges: "18–75" },
  { carrier: "Ethos", bestFor: "100% online, decision in minutes", noExam: "Up to $2M", issueAges: "20–65" },
  { carrier: "Ameritas", bestFor: "Flexible conversion to permanent later", noExam: "Up to $1M", issueAges: "18–70" },
  { carrier: "Mutual of Omaha", bestFor: "Built-in living benefits", noExam: "Up to $300K simplified", issueAges: "18–80" },
];

const faqs = [
  {
    q: "Can I really get term life with no medical exam?",
    a: "For most of my Dayton clients, yes. Many term policies are approved with a few health questions and a quick database check — no needles, no paramedic visit — often with a decision in minutes. Larger amounts or certain health histories may need a short exam, and I'll tell you up front.",
  },
  {
    q: "How fast can I actually be covered?",
    a: "No-exam approvals often come back the same day, sometimes within about 10 minutes of applying. Once approved and the first payment is made, coverage can be in force immediately. Cases that need underwriting typically take a few days to a couple of weeks.",
  },
  {
    q: "How much term life insurance do I need?",
    a: "A common rule of thumb is 10–20× your income, plus your mortgage and any debt, minus savings. For a young Dayton family that's often $250K–$1M. I'll help you land on the right number based on your income, debts and goals — no pressure.",
  },
  {
    q: "What's the difference between term and whole life?",
    a: "Term covers you for a set period (10, 20 or 30 years) at the lowest cost — ideal while you have a mortgage and kids at home. Whole life lasts your entire life and builds cash value, but costs more. Many families use term for the big, temporary needs and a smaller permanent policy for the lifelong ones.",
  },
  {
    q: "What happens when my term ends?",
    a: "You have options: let it expire if you no longer need it, renew it (at a higher rate), or convert it to a permanent policy without a new exam — if your policy includes a conversion option. I steer clients toward carriers with strong conversion features so you keep flexibility.",
  },
  {
    q: "Is no-exam term more expensive?",
    a: "Not necessarily. For healthy applicants, no-exam rates are often competitive with fully-underwritten ones — and because I shop 30+ companies, I can compare both paths and put you with the carrier that prices your profile best.",
  },
];

export default function TermLifePage() {
  return (
    <ProductShell
      ctaHeading="Lock in low-cost coverage while you're young and healthy."
      ctaSub="No exam for most policies. A free quote takes about 10 minutes."
    >
      <SubpageHero
        eyebrow="Term Life / No-Exam · Dayton, OH"
        title="The most coverage for the lowest cost —"
        highlight="no exam."
        answer="Term life insurance gives Dayton families a large benefit for a low monthly cost over a set period — usually 10, 20 or 30 years. Most people qualify with no medical exam and can be approved in about 10 minutes. Because I'm independent, I shop 30+ A-rated companies to find your best rate instead of selling one company's product."
      />

      {/* NO-EXAM PROCESS */}
      <Section
        tone="white"
        eyebrow="The no-exam process"
        title={<>Covered in about <span className="text-navy">10 minutes.</span></>}
        intro="No needles, no paramedic at your kitchen table. Here's how no-exam term actually works."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "1", t: "Answer a few questions", b: "Age, height/weight, tobacco use and a short health history — online or on a quick call. About 10 minutes." },
            { n: "2", t: "Instant database check", b: "The carrier checks prescription and medical databases electronically. Many applicants get an instant decision — no exam." },
            { n: "3", t: "Approved & in force", b: "Sign electronically, make the first payment, and coverage can start the same day. Done from your couch." },
          ].map((s) => (
            <div key={s.n} className="relative rounded-xl2 bg-navy p-7 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-white">{s.n}</span>
              <h3 className="mt-5 font-display text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-white/75">{s.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* COST TABLES */}
      <Section
        tone="cream"
        eyebrow="What it costs"
        title={<>Term life cost <span className="text-navy">by age.</span></>}
        intro="Term life is cheapest the younger you lock it in. Here's a realistic starting point for a healthy non-smoker — rates rise each year you wait, so today is almost always cheaper than next year."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <CostTable
            caption="Est. monthly cost — $250,000, 20-year term, healthy non-smoker"
            columns={["Age", "Female", "Male"]}
            rows={[
              ["25", "$14/mo", "$16/mo"],
              ["30", "$15/mo", "$18/mo"],
              ["35", "$17/mo", "$21/mo"],
              ["40", "$24/mo", "$29/mo"],
              ["45", "$36/mo", "$44/mo"],
              ["50", "$54/mo", "$67/mo"],
              ["55", "$83/mo", "$104/mo"],
            ]}
          />
          <CostTable
            caption="Est. monthly cost — $500,000, 20-year term, healthy non-smoker"
            columns={["Age", "Female", "Male"]}
            rows={[
              ["25", "$22/mo", "$26/mo"],
              ["30", "$24/mo", "$29/mo"],
              ["35", "$28/mo", "$34/mo"],
              ["40", "$41/mo", "$51/mo"],
              ["45", "$64/mo", "$80/mo"],
              ["50", "$98/mo", "$124/mo"],
              ["55", "$153/mo", "$195/mo"],
            ]}
          />
        </div>
      </Section>

      {/* HOW MUCH DO YOU NEED */}
      <Section
        tone="white"
        eyebrow="The right number"
        title={<>How much coverage <span className="text-navy">does your family need?</span></>}
        intro="A simple way to size it: replace your income, then add what you owe."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Replace your income", b: "10–20× your annual income so your family keeps their standard of living." },
            { t: "Pay off the mortgage", b: "Add your remaining home loan so they can stay in the house, free and clear." },
            { t: "Clear other debts", b: "Car loans, credit cards, co-signed student loans — gone, not inherited." },
            { t: "Fund the future", b: "College, childcare, or a cushion so they're not forced to rush back to work." },
          ].map((c) => (
            <div key={c.t} className="rounded-xl2 border border-navy/10 bg-cream p-6 shadow-card">
              <h3 className="font-display text-lg font-bold text-navy">{c.t}</h3>
              <p className="mt-2 text-sm text-ink/70">{c.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-ink/70">
          Not sure where you land? That's literally my job. Tell me about your family and I'll run the number with you —
          then shop it across 30+ companies.
        </p>
      </Section>

      {/* CARRIER COMPARISON */}
      <Section
        tone="cream"
        eyebrow="The independent advantage"
        title={<>One agent, <span className="text-navy">every company.</span></>}
        intro="No-exam carriers price the same person very differently. I compare these and 30+ more to put you with the one that rates your profile best."
      >
        <CarrierTable rows={carrierRows} />
      </Section>

      {/* LOCAL + BYLINE */}
      <Section tone="white" eyebrow="Local to the 937" title={<>For <span className="text-navy">Dayton families.</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <LocalContext
            title="What Dayton families should know"
            points={[
              <>Ohio's <strong>30-day free look</strong> lets you review a new policy risk-free before it's final (Ohio Dept. of Insurance).</>,
              <>Just had a baby, bought a home in <strong>Centerville or Beavercreek</strong>, or started a business? Those are the moments to lock a low term rate.</>,
              <>Stay-at-home parent? Their work has real replacement cost (childcare, household management) — they should be covered too.</>,
              <>Rates are based on your age <em>today</em> — every year you wait, the same coverage costs more.</>,
            ]}
          />
          <AuthorByline />
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" tone="cream" eyebrow="Quick answers" title={<>Term life <span className="text-navy">questions, answered.</span></>}>
        <Faq items={faqs} />
        <div className="mt-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink/40">Explore other coverage</p>
          <RelatedProducts exclude="/term-life-insurance" />
        </div>
      </Section>
    </ProductShell>
  );
}
