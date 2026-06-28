"use client";

import { motion } from "framer-motion";

type AgentRole = {
  name: string;
  role: string;
  tone: "indigo" | "violet" | "coral";
  status: string;
  task: string;
};

const agents: AgentRole[] = [
  { name: "Atlas", role: "Strategy Analyst", tone: "indigo", status: "Analyzing", task: "Q3 market scan" },
  { name: "Lyra", role: "Content Writer", tone: "violet", status: "Writing", task: "Launch blog post" },
  { name: "Orion", role: "Data Analyst", tone: "coral", status: "Processing", task: "Pipeline ETL" },
  { name: "Vega", role: "Outbound SDR", tone: "violet", status: "Sending", task: "847 personalized emails" },
  { name: "Nova", role: "Ops Coordinator", tone: "indigo", status: "Routing", task: "Vendor approvals" },
  { name: "Rhea", role: "QA Reviewer", tone: "coral", status: "Reviewing", task: "PR #2241" },
];

const dot = {
  indigo: "#6366f1",
  violet: "#8b7dff",
  coral: "#f3a481",
} as const;

const conversations = [
  { from: "Atlas", to: "Lyra", text: "Top 3 themes for the launch post" },
  { from: "Vega", to: "Orion", text: "Pull ICP segment for outbound batch" },
  { from: "Rhea", to: "Nova", text: "Flagging vendor SLA on contract #44" },
];

export default function Workforce() {
  return (
    <section id="workforce" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-divider" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">Your AI Workforce</div>
            <h2
              className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              A team that{" "}
              <span className="text-gradient">talks to itself</span> and gets it done.
            </h2>
            <p className="mt-6 text-lg text-ink-dim leading-relaxed max-w-lg">
              Every Jupiter agent is purpose-built for a role and ships with full computer-use
              capability. They reason together, hand off context, and execute end-to-end across
              your stack.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                ["Multi-agent collaboration", "Agents negotiate, delegate, and share memory across tasks."],
                ["Full computer use", "Browsers, spreadsheets, CRMs, internal tools — agents operate them like a person."],
                ["Outcome-driven loops", "Every agent runs until the goal is met, escalating only when it should."],
              ].map(([t, b]) => (
                <li key={t} className="flex gap-3">
                  <span
                    className="mt-1 w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(99,102,241,0.18), rgba(243,164,129,0.14))",
                      border: "1px solid rgba(139,125,255,0.3)",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12l5 5 10-10" stroke="#c8c4ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-ink text-[15px] font-medium">{t}</div>
                    <div className="text-ink-dim text-sm mt-0.5 max-w-md leading-relaxed">{b}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — interactive grid of agents */}
          <div className="relative card-glass p-5 md:p-7">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-coral1" />
                <span className="w-2.5 h-2.5 rounded-full bg-violet1" />
                <span className="w-2.5 h-2.5 rounded-full bg-indigo1" />
                <span className="text-xs text-ink-mute ml-2 font-mono">jupiter ▸ workforce</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-ink-mute">live</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {agents.map((a, i) => (
                <motion.div
                  key={a.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="rounded-2xl p-4 border border-[var(--line)] bg-white/[0.025] hover:bg-white/[0.05] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-semibold"
                        style={{
                          background: `${dot[a.tone]}1f`,
                          color: dot[a.tone],
                          border: `1px solid ${dot[a.tone]}55`,
                        }}
                      >
                        {a.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-[13.5px] text-ink font-medium leading-tight">{a.name}</div>
                        <div className="text-[11px] text-ink-mute">{a.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="inline-block w-1.5 h-1.5 rounded-full"
                        style={{
                          background: dot[a.tone],
                          boxShadow: `0 0 10px ${dot[a.tone]}`,
                          animation: "pulseGlow 1.6s ease-in-out infinite",
                        }}
                      />
                      <span className="text-[10.5px] text-ink-dim">{a.status}</span>
                    </div>
                  </div>
                  <div className="mt-3 text-[12px] text-ink-dim flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="text-ink-mute">
                      <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    {a.task}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Cross-agent conversation feed */}
            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-black/30 p-4">
              <div className="text-[10.5px] uppercase tracking-[0.2em] text-ink-mute mb-3">
                Inter-agent channel
              </div>
              <div className="space-y-2.5">
                {conversations.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.15 }}
                    className="flex items-start gap-2.5 text-[12.5px]"
                  >
                    <span className="text-violet1 font-mono shrink-0">{c.from}</span>
                    <span className="text-ink-mute">→</span>
                    <span className="text-coral1 font-mono shrink-0">{c.to}</span>
                    <span className="text-ink-dim truncate">{c.text}</span>
                  </motion.div>
                ))}
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet1" />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet1" />
                  <span className="typing-dot w-1.5 h-1.5 rounded-full bg-violet1" />
                  <span className="ml-2 text-[11px] text-ink-mute font-mono">Atlas is replying...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
