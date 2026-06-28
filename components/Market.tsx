"use client";

import { motion } from "framer-motion";

const layers = [
  { label: "TAM", value: "$4.4T", sub: "Global annual economic value AI agents can create across enterprise operations.", size: 100, color: "#6366f1" },
  { label: "SAM", value: "$420B", sub: "Knowledge work automation: software, sales, marketing, finance, ops, HR, analytics.", size: 72, color: "#8b7dff" },
  { label: "SOM", value: "$12B+", sub: "North American SMBs and mid-market adopting AI workforce autonomy in the next five years.", size: 46, color: "#f3a481" },
];

export default function Market() {
  return (
    <section id="market" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-divider" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-5">Market</div>
            <h2
              className="font-display font-light text-5xl md:text-6xl leading-[1.02] tracking-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              The future <br /> workforce is{" "}
              <span className="text-gradient">AI.</span>
            </h2>
            <p className="mt-6 text-lg text-ink-dim leading-relaxed max-w-lg">
              Jupiter is the operating system for AI employees, unlocking trillions in economic
              value — and we're the category-defining platform building it.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-3">
              {[
                ["Labor gap", "Persistent shortages drive demand"],
                ["Cost pressure", "Lower operating cost beats hiring"],
                ["AI adoption", "Curve is steepening, not flattening"],
                ["AI employees", "From assistants to autonomous workers"],
              ].map(([t, b]) => (
                <div key={t} className="card-glass p-4">
                  <div className="text-[13px] font-medium text-ink">{t}</div>
                  <div className="text-[12.5px] text-ink-dim mt-1">{b}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[420px] flex items-center justify-center">
            <div className="absolute inset-0 bg-brand-radial pointer-events-none" />
            {layers.map((l, i) => (
              <motion.div
                key={l.label}
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: "easeOut" }}
                className="absolute rounded-full flex items-center justify-center"
                style={{
                  width: `${l.size}%`,
                  height: `${l.size}%`,
                  border: `1px solid ${l.color}55`,
                  background: `radial-gradient(circle at 60% 40%, ${l.color}26, transparent 70%)`,
                  boxShadow: `0 0 80px -20px ${l.color}66`,
                }}
              >
                <div className="text-center">
                  <div
                    className="font-display text-4xl md:text-5xl tracking-tight"
                    style={{ color: l.color, letterSpacing: "-0.03em" }}
                  >
                    {l.value}
                  </div>
                  <div className="text-[10.5px] uppercase tracking-[0.22em] text-ink-dim mt-1">
                    {l.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
