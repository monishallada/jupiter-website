"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    tag: "You define",
    title: "Describe the outcome.",
    body: "Tell Jupiter what you want — “Run our outbound for Q3” or “Audit every vendor contract”. No flows, no scripts.",
    accent: "indigo",
  },
  {
    num: "02",
    tag: "Jupiter builds",
    title: "The right team appears.",
    body: "Jupiter assembles specialized AI employees and equips them with the tools and integrations they need.",
    accent: "violet",
  },
  {
    num: "03",
    tag: "They execute",
    title: "Agents collaborate to ship it.",
    body: "Your AI employees talk to each other, take action across your stack, and adapt as they go — until the work is done.",
    accent: "coral",
  },
  {
    num: "04",
    tag: "You get results",
    title: "Work is delivered.",
    body: "Finished output, not status updates. Reports, campaigns, pipelines — handed back to you, ready to use.",
    accent: "violet",
  },
];

const dotColor = {
  indigo: "#6366f1",
  violet: "#8b7dff",
  coral: "#f3a481",
} as const;

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-divider" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">How Jupiter Works</div>
          <h2
            className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
            style={{ letterSpacing: "-0.03em" }}
          >
            From an outcome you describe, to{" "}
            <span className="text-gradient">work that ships.</span>
          </h2>
          <p className="mt-5 text-lg text-ink-dim leading-relaxed">
            Jupiter doesn't assist. Jupiter gets work done.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => {
            const color = dotColor[s.accent as keyof typeof dotColor];
            return (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative card-glass p-6 md:p-7 overflow-hidden"
              >
                <div
                  className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-40 blur-3xl"
                  style={{ background: color }}
                />
                <div className="relative">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.22em]" style={{ color }}>
                      {s.tag}
                    </span>
                    <span className="font-display text-2xl text-ink-mute">{s.num}</span>
                  </div>
                  <h3
                    className="mt-4 font-display text-2xl leading-snug tracking-tight"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] text-ink-dim leading-relaxed">{s.body}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Big stats row */}
        <div className="mt-14 grid sm:grid-cols-3 gap-4">
          <Stat title="10×" sub="faster execution" tone="#8b7dff" />
          <Stat title="Lower" sub="operating cost" tone="#f3a481" />
          <Stat title="Consistent" sub="high-quality output" tone="#6366f1" />
        </div>
      </div>
    </section>
  );
}

function Stat({ title, sub, tone }: { title: string; sub: string; tone: string }) {
  return (
    <div className="card-glass p-6 flex items-baseline gap-4">
      <div
        className="font-display text-4xl md:text-5xl tracking-tight"
        style={{ color: tone, letterSpacing: "-0.03em" }}
      >
        {title}
      </div>
      <div className="text-sm text-ink-dim">{sub}</div>
    </div>
  );
}
