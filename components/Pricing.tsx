"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    price: "$15,000",
    period: "one-time",
    blurb: "Validate the model with your first AI workforce.",
    features: ["1–3 specialized agents", "Setup & onboarding", "Core integrations", "Light agent training"],
    cta: "Start with Jupiter",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$50,000",
    period: "setup",
    sub: "+ $5,000 / month",
    blurb: "Scale a coordinated multi-agent team across departments.",
    features: ["Up to 10 agents", "Custom API integrations", "Live monitoring & dashboards", "Monthly optimization"],
    cta: "Talk to founders",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "from $90,000",
    period: "annual",
    sub: "+ $10–25K / month",
    blurb: "An AI workforce that runs your entire operation.",
    features: ["Unlimited agents & departments", "Security & compliance review", "Dedicated 24/7 support", "Custom roles built for you"],
    cta: "Request access",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-divider" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">Pricing</div>
          <h2
            className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
            style={{ letterSpacing: "-0.03em" }}
          >
            Outcome-priced.{" "}
            <span className="text-gradient">Built to scale with you.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-dim leading-relaxed max-w-2xl">
            You're paying for results — not seats, not tokens. Start with a focused team, expand
            into a full AI workforce.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className={`relative card-glass p-7 md:p-8 flex flex-col ${
                t.highlight ? "pricing-glow shadow-glow" : ""
              }`}
              style={t.highlight ? { transform: "translateY(-6px)" } : {}}
            >
              {t.highlight && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium"
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b7dff 60%, #f3a481)",
                    color: "white",
                    boxShadow: "0 0 30px -4px rgba(99,102,241,0.6)",
                  }}
                >
                  Most popular
                </span>
              )}

              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl tracking-tight">{t.name}</h3>
                <span className="text-[10px] uppercase tracking-[0.18em] text-ink-mute">
                  {t.period}
                </span>
              </div>

              <div className="mt-6">
                <div
                  className="font-display text-5xl tracking-tight text-gradient-cool"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {t.price}
                </div>
                {t.sub && (
                  <div className="mt-1 text-sm text-ink-dim">{t.sub}</div>
                )}
              </div>

              <p className="mt-5 text-[14.5px] text-ink-dim leading-relaxed">{t.blurb}</p>

              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14px] text-ink">
                    <span className="mt-1 shrink-0 w-4 h-4 rounded-md bg-violet1/15 border border-violet1/35 flex items-center justify-center">
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12l5 5 10-10" stroke="#c8c4ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full py-3 px-5 text-sm font-medium transition-all ${
                  t.highlight ? "btn-primary" : "btn-ghost"
                }`}
              >
                {t.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-ink-mute">
          <span className="text-ink-dim">Gross margin</span> 80%+ · <span className="text-ink-dim">NRR</span> 120%+ · <span className="text-ink-dim">LTV/CAC</span> 5×+
        </div>
      </div>
    </section>
  );
}
