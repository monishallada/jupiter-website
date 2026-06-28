"use client";

import { motion } from "framer-motion";

const pains = [
  {
    icon: (
      <path d="M12 8v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
    title: "Employees burn hours on busywork",
    body: "Knowledge workers lose entire days to repetitive coordination — not the decisions you hired them for.",
  },
  {
    icon: (
      <path d="M16 11V7a4 4 0 10-8 0v4M5 11h14l-1 10H6L5 11z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
    title: "Hiring is slow, expensive, hard",
    body: "Job markets are tight, ramp time is long, and the cost per seat keeps climbing.",
  },
  {
    icon: (
      <path d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
    title: "AI tools answer — they don't execute",
    body: "Chatbots draft replies. They don't finish the spreadsheet, run the campaign, or close the loop.",
  },
  {
    icon: (
      <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ),
    title: "Dozens of disconnected SaaS tools",
    body: "Email, CRM, sheets, decks, dashboards — no unified execution layer. People are the glue.",
  },
];

export default function Problem() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-20 items-start">
          {/* Left — narrative */}
          <div className="lg:sticky lg:top-32">
            <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">The Problem</div>
            <h2
              className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              Businesses are{" "}
              <span className="text-gradient">drowning</span> in repetitive work.
            </h2>
            <p className="mt-6 text-lg text-ink-dim max-w-md leading-relaxed">
              Every day, companies spend millions of hours coordinating tasks that should run
              themselves. People become routers between tools instead of decision-makers.
            </p>

            <div className="mt-8 flex items-center gap-3 text-xs text-ink-mute">
              <Flow />
            </div>
          </div>

          {/* Right — pain cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {pains.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="card-glass p-5 md:p-6"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: "linear-gradient(135deg, rgba(99,102,241,0.18), rgba(139,125,255,0.08))",
                    border: "1px solid rgba(139,125,255,0.25)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-violet1">
                    {p.icon}
                  </svg>
                </div>
                <div className="text-[15px] font-medium text-ink">{p.title}</div>
                <p className="mt-2 text-sm text-ink-dim leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Flow() {
  const steps = ["Need", "Hire", "Train", "Manage", "Coordinate", "Maybe done"];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-white/[0.03] text-ink-dim">
            {s}
          </div>
          {i < steps.length - 1 && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-ink-mute">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
