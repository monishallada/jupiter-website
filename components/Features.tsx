"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Open computer use",
    body: "Jupiter agents drive real software — browsers, dashboards, spreadsheets, internal apps. If a person can do it, your AI workforce can do it.",
    visual: <ComputerUseVisual />,
  },
  {
    title: "Prompt-built agents",
    body: "Spin up a new AI employee in plain English. Describe the role, tools, and outcome — Jupiter handles the rest.",
    visual: <PromptVisual />,
  },
  {
    title: "Agent ↔ agent collaboration",
    body: "Every agent can talk to every other agent. They negotiate, hand off tasks, and form ad-hoc pods around any goal.",
    visual: <GraphVisual />,
  },
  {
    title: "Always-on execution",
    body: "Your workforce doesn't sleep. Agents run continuously, escalate only when they need you, and ship work overnight.",
    visual: <ClockVisual />,
  },
];

export default function Features() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-divider" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">Capabilities</div>
          <h2
            className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
            style={{ letterSpacing: "-0.03em" }}
          >
            One platform.{" "}
            <span className="text-gradient">An entire workforce.</span>
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              className="card-glass p-6 md:p-8 group"
            >
              <div className="h-44 -mx-2 mb-6 rounded-2xl overflow-hidden relative bg-gradient-to-br from-white/[0.03] to-transparent border border-[var(--line)] flex items-center justify-center">
                {f.visual}
              </div>
              <h3
                className="font-display text-2xl md:text-[26px] tracking-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {f.title}
              </h3>
              <p className="mt-2 text-[15px] text-ink-dim leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----- decorative inline visuals ----- */

function ComputerUseVisual() {
  return (
    <div className="absolute inset-0 p-4">
      <div className="h-full w-full rounded-xl bg-black/40 border border-[var(--line)] overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--line)]">
          <span className="w-2 h-2 rounded-full bg-coral1" />
          <span className="w-2 h-2 rounded-full bg-violet1" />
          <span className="w-2 h-2 rounded-full bg-indigo1" />
          <span className="ml-2 text-[10px] text-ink-mute font-mono truncate">app.crm.io / leads</span>
        </div>
        <div className="p-3 space-y-1.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-3 rounded bg-white/[0.04] relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo1/40 to-violet1/30"
                style={{ width: `${30 + i * 18}%` }}
              />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-2 text-[10px] font-mono text-ink-dim bg-black/60 border border-[var(--line)] rounded-md px-2 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-violet1" style={{ boxShadow: "0 0 8px #8b7dff" }} />
          Agent clicking…
        </div>
      </div>
    </div>
  );
}

function PromptVisual() {
  return (
    <div className="absolute inset-0 p-5 flex items-center">
      <div className="w-full rounded-xl bg-black/40 border border-[var(--line)] p-3 font-mono text-[12px]">
        <div className="text-ink-mute">› build me an agent</div>
        <div className="mt-1.5 text-ink">
          <span className="text-coral1">role</span>: SDR
        </div>
        <div className="text-ink">
          <span className="text-coral1">tools</span>: <span className="text-violet1">[hubspot, gmail, linkedin]</span>
        </div>
        <div className="text-ink">
          <span className="text-coral1">goal</span>: book 30 meetings / week
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-indigo1/15 border border-indigo1/40 text-indigo1">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo1" />
          deployed ✓
        </div>
      </div>
    </div>
  );
}

function GraphVisual() {
  return (
    <svg viewBox="0 0 360 180" className="absolute inset-0 w-full h-full">
      <defs>
        <linearGradient id="ln" x1="0" x2="1">
          <stop offset="0" stopColor="#6366f1" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f3a481" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {[
        [60, 50, 180, 90],
        [180, 90, 300, 60],
        [180, 90, 80, 140],
        [180, 90, 280, 140],
        [60, 50, 280, 140],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="url(#ln)"
          strokeWidth="1.4"
          className="dash-line"
          opacity="0.7"
        />
      ))}
      {[
        [60, 50, "#6366f1"],
        [180, 90, "#8b7dff"],
        [300, 60, "#f3a481"],
        [80, 140, "#8b7dff"],
        [280, 140, "#f3a481"],
      ].map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x as number} cy={y as number} r="14" fill={`${c}22`} stroke={c as string} strokeWidth="1.5" />
          <circle cx={x as number} cy={y as number} r="4" fill={c as string} />
        </g>
      ))}
    </svg>
  );
}

function ClockVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-32 h-32">
        <div
          className="absolute inset-0 rounded-full border border-[var(--line)]"
          style={{
            background:
              "conic-gradient(from 0deg, #6366f1, #8b7dff, #f3a481, #6366f1)",
            mask: "radial-gradient(circle, transparent 56%, black 57%)",
            WebkitMask: "radial-gradient(circle, transparent 56%, black 57%)",
            animation: "ringSpin 12s linear infinite",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="font-display text-2xl text-gradient-cool">24/7</div>
            <div className="text-[10px] text-ink-mute tracking-[0.2em] mt-1 uppercase">running</div>
          </div>
        </div>
      </div>
    </div>
  );
}
