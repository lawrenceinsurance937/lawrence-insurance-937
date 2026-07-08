"use client";

import { useState } from "react";

const coverageOptions = ["$100,000", "$250,000", "$500,000", "$1,000,000", "$2,000,000"];

export default function QuoteWidget() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [smoker, setSmoker] = useState("Non-smoker");
  const [age, setAge] = useState("");
  const [coverage, setCoverage] = useState("$250,000");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);
    const data = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    data.forEach((value, key) => params.append(key, value.toString()));

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Form submission failed");
        setSubmitted(true);
      })
      .catch(() => setError(true));
  }

  return (
    <div className="rounded-xl2 border border-navy/10 bg-white p-6 shadow-lift sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal/10 text-teal-600">⚡</span>
        <div>
          <p className="font-display text-lg font-bold text-navy">See your price in 60 seconds</p>
          <p className="text-sm text-ink/60">No exam. No obligation. No spam.</p>
        </div>
      </div>

      {submitted ? (
        <div className="rounded-lg bg-teal/5 p-5 text-center">
          <p className="font-display text-lg font-bold text-navy">Got it — thanks! 🎉</p>
          <p className="mt-1 text-sm text-ink/70">
            Antwan will text you a real quote shortly. Prefer to talk now? Call/text{" "}
            <a href="tel:+19375547159" className="font-semibold text-teal-600">(937) 554-7159</a>.
          </p>
        </div>
      ) : (
        <form
          className="grid gap-4"
          name="quote-request"
          method="POST"
          data-netlify="true"
          {...{ "netlify-honeypot": "bot-field" }}
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value="quote-request" readOnly />
          <p hidden>
            <label>
              Leave this field blank
              <input name="bot-field" />
            </label>
          </p>
          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm font-semibold text-navy">
              Name
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                autoComplete="name"
                className="mt-1.5 w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink focus:border-teal focus:outline-none"
              />
            </label>
            <label className="text-sm font-semibold text-navy">
              Phone
              <input
                type="tel"
                name="phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(937) 555-0100"
                autoComplete="tel"
                className="mt-1.5 w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink focus:border-teal focus:outline-none"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="text-sm font-semibold text-navy">
              I'm a…
              <select
                name="smoker"
                value={smoker}
                onChange={(e) => setSmoker(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink focus:border-teal focus:outline-none"
              >
                <option>Non-smoker</option>
                <option>Smoker</option>
              </select>
            </label>
            <label className="text-sm font-semibold text-navy">
              Age
              <input
                type="number"
                name="age"
                min={18}
                max={85}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="42"
                className="mt-1.5 w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink focus:border-teal focus:outline-none"
              />
            </label>
          </div>
          <label className="text-sm font-semibold text-navy">
            Coverage I want
            <select
              name="coverage"
              value={coverage}
              onChange={(e) => setCoverage(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-navy/15 bg-white px-3 py-2.5 font-normal text-ink focus:border-teal focus:outline-none"
            >
              {coverageOptions.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-gold w-full !pl-4">
            See My Price <span className="cta-ico">→</span>
          </button>
          {error && (
            <p className="text-center text-xs font-semibold text-navy">
              Something didn't go through. Please try again, or call/text{" "}
              <a href="tel:+19375547159" className="text-teal-600">(937) 554-7159</a>.
            </p>
          )}
          <p className="text-center text-xs text-ink/50">
            Your info is private and never sold. By submitting you agree to be contacted about your quote.
          </p>
        </form>
      )}
    </div>
  );
}
