"use client";

import { motion } from "framer-motion";
import JupiterPlanet from "./JupiterPlanet";
import Wordmark from "./Wordmark";

export default function Hero() {
  return (
    <section className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-brand-radial pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-center">
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--line)] bg-white/[0.03] text-xs text-ink-dim mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-indigo1 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo1" />
              </span>
              Now deploying autonomous AI workforces
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="font-display font-light tracking-tight leading-[0.95] text-[44px] sm:text-6xl md:text-7xl lg:text-[88px]"
              style={{ letterSpacing: "-0.035em" }}
            >
              The operating system{" "}
              <span className="block">
                for <span className="text-gradient">AI employees.</span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 text-lg md:text-xl text-ink-dim max-w-xl leading-relaxed"
            >
              Describe an outcome. <Wordmark size="sm" className="text-ink" /> builds a team of
              specialized AI employees that collaborate, take action, and finish the work — no
              hiring, no juggling tools.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#cta" className="btn-primary">
                Open Dashboard
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#how" className="btn-ghost">
                See how it works
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 flex items-center gap-6 text-xs text-ink-mute"
            >
              <div className="flex items-center gap-2">
                <Check /> 10× execution
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Check /> 80%+ gross margins
              </div>
              <div className="flex items-center gap-2">
                <Check /> Outcome-priced
              </div>
            </motion.div>
          </div>

          {/* Right column — planet + orbiting agent cards */}
          <div className="relative flex items-center justify-center min-h-[460px]">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="relative"
            >
              <JupiterPlanet size={420} />
            </motion.div>

            {/* Floating agent chips orbiting the planet */}
            <OrbitChip delay={0.4} x="-58%" y="-30%" label="Strategy Analyst" status="Active" tone="violet" />
            <OrbitChip delay={0.6} x="58%" y="-12%" label="Content Writer" status="Writing" tone="coral" />
            <OrbitChip delay={0.8} x="-66%" y="34%" label="Data Analyst" status="Processing" tone="indigo" />
            <OrbitChip delay={1.0} x="62%" y="40%" label="Marketing Specialist" status="Active" tone="violet" />
          </div>
        </div>

        {/* Hairline footer */}
        <div className="mt-20 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-ink-mute">
          <span>jupiterterminal.com</span>
          <span className="hidden md:inline">Get work done.</span>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12l5 5 10-10" stroke="#8b7dff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OrbitChip({
  delay = 0,
  x,
  y,
  label,
  status,
  tone = "indigo",
}: {
  delay?: number;
  x: string;
  y: string;
  label: string;
  status: string;
  tone?: "indigo" | "violet" | "coral";
}) {
  const dot =
    tone === "indigo" ? "#6366f1" : tone === "violet" ? "#8b7dff" : "#f3a481";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        transform: `translate(calc(-50% + ${x}), calc(-50% + ${y}))`,
      }}
    >
      <div className="card-glass px-3.5 py-2.5 rounded-2xl flex items-center gap-3 min-w-[200px] shadow-glow-soft">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold"
          style={{ background: `${dot}22`, color: dot, border: `1px solid ${dot}55` }}
        >
          AI
        </div>
        <div className="flex-1">
          <div className="text-[12px] text-ink leading-tight">{label}</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: dot, boxShadow: `0 0 8px ${dot}` }}
            />
            <span className="text-[10px] text-ink-mute">{status}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
