import QuoteWidget from "@/components/QuoteWidget";
import MobileBar from "@/components/MobileBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Carriers from "@/components/Carriers";
import FinalCta from "@/components/FinalCta";

const relief = [
  { icon: "🩺", title: "No medical exam", body: "Most policies are approved with a few health questions — often in minutes, not weeks." },
  { icon: "🤝", title: "One agent, every company", body: "I'm independent. I compare 30+ carriers so you don't have to shop them one by one." },
  { icon: "📍", title: "A real person in Dayton", body: "Call or text me directly. No call center, no robots — just your neighbor in the 937." },
];

const steps = [
  { n: "1", title: "Get your free quote", body: "Answer a few questions online or on a quick call. About 10 minutes." },
  { n: "2", title: "I shop 30+ companies", body: "I find the best coverage and price for your health, age, and budget." },
  { n: "3", title: "Your family's protected", body: "Most policies issue fast. You relax knowing it's finally done." },
];

const products = [
  { tag: "Most popular", title: "Term Life", href: "/term-life-insurance", body: "Big coverage, low cost. Protect your income and family for 10–30 years — no exam." },
  { tag: "Ages 45–85", title: "Final Expense", href: "/final-expense-insurance", body: "No-exam whole life that covers funeral and burial costs so your family doesn't have to." },
  { tag: "Homeowners", title: "Mortgage Protection", href: "/mortgage-protection", body: "Pay off the house if something happens to you, so your family keeps their home." },
  { tag: "Living benefits", title: "IUL / Cash Value", href: "/iul-cash-value", body: "Life insurance that grows tax-advantaged cash value you can use while you're living." },
  { tag: "Lifelong", title: "Whole Life", href: "/whole-life-insurance", body: "Never expires, locked-in rate, builds cash value. Leave something behind for good." },
  { tag: "Guaranteed", title: "Guaranteed Issue", href: "/guaranteed-issue", body: "Been declined or have health issues? Coverage with no health questions — guaranteed." },
];

const carriers = ["Ethos", "Banner Life", "Protective", "Ameritas", "Mutual of Omaha"];

const awards = [
  ["A+", "Carrier ratings"],
  ["30+", "Companies shopped"],
  ["10 min", "Typical quote"],
  ["937", "Local to Dayton"],
  ["$0", "Cost to use me"],
];

const faqs = [
  { q: "Do I really not need a medical exam?", a: "For most of my clients — no. Many policies are approved with just a few health questions, often in minutes." },
  { q: "How much life insurance do I need?", a: "A common starting point is 10–20× your income, plus your mortgage and any debt. I'll help you land on the right number — no pressure." },
  { q: "Term vs. whole life — which is right for me?", a: "Term gives you the most coverage for the lowest cost for a set period. Whole life lasts your whole life and builds cash value. We'll match it to your goal." },
  { q: "What if I've been declined before?", a: "You still have options — including guaranteed-issue policies with no health questions. Being declined once doesn't mean you can't get covered." },
  { q: "Does it cost more to use an agent?", a: "No. You pay the same premium whether you use me or not — I'm paid by the insurance company. You just get someone shopping on your side." },
];

export default function Home() {
  return (
    <main className="pb-16 lg:pb-0">
      <MobileBar />
      <SiteHeader variant="overlay" />

      {/* HERO */}
      <section className="relative overflow-hidden bg-cream text-ink">
        <div className="pointer-events-none absolute -right-20 -top-24 h-96 w-96 rounded-full bg-navy/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-36">
          <div>
            <span className="eyebrow">Dayton's Independent Life Insurance Agent</span>
            <h1 className="h-display mt-5 text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Get your family covered in about 10 minutes — <span className="ink-circle">no medical exam.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink/70">
              I'm Antwan Lawrence. I'm independent, so I shop 30+ top companies to find Dayton families the right coverage
              at the right price — not whatever one company is selling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn-gold">
                Get My Free Quote <span className="cta-ico">→</span>
              </a>
              <a href="#about" className="btn-outline">
                Book a 15-min call <span className="cta-ico">→</span>
              </a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/55">
              <span>⭐ 4.9 on Google</span>
              <span>🛡️ Licensed in Ohio</span>
              <span>🤝 30+ carriers shopped</span>
              <span>⚡ Most approvals in minutes</span>
            </div>
          </div>

          <div className="relative">
            {/* Floating "protection" badges, GlobalGuard-style */}
            <div className="absolute -left-3 -top-4 z-10 hidden items-center gap-2 rounded-2xl border border-navy/10 bg-white px-3.5 py-2.5 shadow-lift sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal/10 text-teal-600">✓</span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-navy">No medical exam</p>
                <p className="text-[11px] text-ink/55">Approved in minutes</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-3 z-10 hidden items-center gap-2 rounded-2xl border border-navy/10 bg-white px-3.5 py-2.5 shadow-lift sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold">★</span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-navy">4.9 on Google</p>
                <p className="text-[11px] text-ink/55">Dayton families</p>
              </div>
            </div>

            <div id="quote" className="scroll-mt-24">
              <QuoteWidget />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-navy/10 bg-white py-7">
        <div className="container-x">
          <p className="text-center text-sm font-medium text-ink/50">
            Trusted by Dayton families — shopping <span className="font-bold text-navy">30+ A-rated carriers</span> so you don't have to
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-70">
            {carriers.slice(0, 6).map((c) => (
              <span key={c} className="font-display text-base font-semibold text-ink/45">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM → RELIEF */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">The honest truth</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Life insurance shouldn't be <span className="text-navy">confusing, slow, or pushy.</span>
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Most people put it off for years — too many companies, too much fine print, and a salesperson pushing one
              product. Meanwhile your family is left unprotected. It doesn't have to be that way.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {relief.map((r) => (
              <div key={r.title} className="rounded-xl2 border border-navy/10 bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-2xl">{r.icon}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">{r.title}</h3>
                <p className="mt-2 text-ink/70">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-STEP PLAN */}
      <section className="bg-white py-20">
        <div className="container-x">
          <div className="text-center">
            <span className="eyebrow">Simple as 1-2-3</span>
            <h2 className="h-display mx-auto mt-4 max-w-xl text-3xl text-ink sm:text-4xl">
              Getting covered is <span className="text-navy">simple.</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-xl2 bg-navy p-7 text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-lg font-extrabold text-white">
                  {s.n}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-white/75">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#quote" className="btn-gold">
              Start My Free Quote <span className="cta-ico">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="scroll-mt-20 bg-cream py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Coverage options</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Coverage for <span className="text-navy">wherever you are in life.</span>
            </h2>
            <p className="mt-4 text-lg text-ink/70">Six ways I protect Dayton families. Not sure which fits? That's literally my job — just ask.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => {
              const featured = i === 1;
              return (
                <a
                  key={p.title}
                  href={p.href}
                  className={`group flex flex-col rounded-xl2 border p-6 shadow-card transition hover:shadow-lift ${
                    featured ? "border-navy bg-navy text-white" : "border-navy/10 bg-white"
                  }`}
                >
                  <span
                    className={`self-start rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                      featured ? "bg-white/15 text-white" : "bg-gold/15 text-gold-600"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <h3 className={`mt-4 font-display text-xl font-bold ${featured ? "text-white" : "text-navy"}`}>{p.title}</h3>
                  <p className={`mt-2 flex-1 ${featured ? "text-white/80" : "text-ink/70"}`}>{p.body}</p>
                  <span className={`mt-4 text-sm font-semibold transition group-hover:translate-x-0.5 ${featured ? "text-white" : "text-gold-600"}`}>
                    Learn more →
                  </span>
                </a>
              );
            })}
            <div className="flex flex-col justify-center rounded-xl2 border border-navy/15 bg-white p-6">
              <h3 className="font-display text-xl font-bold text-navy">Not sure what you need?</h3>
              <p className="mt-2 text-ink/70">Tell me about your family and I'll point you to the right fit — no pressure.</p>
              <a href="#quote" className="btn-gold mt-4 self-start !py-1.5 !pl-5 !text-sm">
                Ask Antwan <span className="cta-ico !h-7 !w-7">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY INDEPENDENT */}
      <section id="why" className="scroll-mt-20 bg-white py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">The difference</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Why an independent agent <span className="text-navy">beats a "captive" one.</span>
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              A captive agent works for one company. I work for you — and that changes everything about the coverage and
              price you end up with.
            </p>
            <blockquote className="mt-6 border-l-4 border-gold pl-5 text-lg font-medium text-navy">
              "My job isn't to sell you a company's policy. It's to get your family the right protection — period."
              <span className="mt-1 block text-sm font-semibold text-ink/50">— Antwan Lawrence</span>
            </blockquote>
            <a href="#quote" className="btn-outline mt-7">
              See what I can find you <span className="cta-ico">→</span>
            </a>
          </div>
          <div className="grid gap-4">
            <div className="rounded-xl2 border border-navy/10 bg-cream p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-ink/40">A captive agent</p>
              <p className="mt-2 text-ink/75">Works for one company. Sells you their product — even if it's not the best fit or the best price for your family.</p>
            </div>
            <div className="rounded-xl2 border-2 border-teal bg-teal/5 p-6">
              <p className="text-xs font-bold uppercase tracking-wide text-teal-600">Antwan — independent</p>
              <p className="mt-2 text-navy">Works for <strong>you</strong>. Shops 30+ companies and brings you the best fit. Same coverage, often a better price.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CARRIERS */}
      <Carriers />

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20 bg-cream py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative">
            <div className="aspect-[7/6] overflow-hidden rounded-xl2 bg-navy shadow-lift">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/antwan-lawrence.jpg"
                alt="Antwan Lawrence, independent life insurance agent in Dayton, Ohio, with his wife"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-gold font-display text-white shadow-lift">
              <span className="text-2xl font-extrabold leading-none">937</span>
              <span className="text-[10px] font-bold uppercase tracking-wide">Dayton</span>
            </div>
          </div>
          <div>
            <span className="eyebrow">Your guide</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              Hi, I'm Antwan — <span className="text-navy">your neighbor in the 937.</span>
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              I got into this business for one reason: too many families I knew were left scrambling when they lost
              someone — funeral bills, lost income, no plan. I decided to be the person who makes sure that doesn't happen.
            </p>
            <p className="mt-3 text-lg text-ink/70">
              I'm independent on purpose. That means I answer to you, not a corporate sales quota. Call me, text me — I'm
              right here in Dayton, and I'll make this simple.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["Licensed in Ohio", "Based in Dayton"].map((chip) => (
                <span key={chip} className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy">{chip}</span>
              ))}
            </div>
            <a href="#quote" className="btn-gold mt-7">
              Book a 15-min call <span className="cta-ico">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* AWARDS / PROOF STRIP */}
      <section className="bg-cream pb-4">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-4 rounded-xl2 border border-navy/10 bg-white p-6 shadow-card sm:grid-cols-3 lg:grid-cols-5">
            {awards.map(([stat, label]) => (
              <div key={label} className="text-center">
                <p className="font-display text-3xl font-extrabold text-navy">{stat}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink/50">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-cream py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <span className="eyebrow">Quick answers</span>
            <h2 className="h-display mt-4 text-3xl text-ink sm:text-4xl">
              You've got questions. <span className="text-navy">Good.</span>
            </h2>
            <p className="mt-4 text-ink/70">Here are the ones I hear most. Don't see yours? Just text me.</p>
          </div>
          <div className="divide-y divide-navy/10 rounded-xl2 border border-navy/10 bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-bold text-navy">
                  {f.q}
                  <span className="ml-4 text-gold transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <FinalCta />

      {/* FOOTER */}
      <SiteFooter />
    </main>
  );
}
