"use client";

import JupiterPlanet from "./JupiterPlanet";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-5xl px-5 md:px-8">
        <div className="relative card-glass overflow-hidden p-10 md:p-16 text-center">
          {/* Glowing planet behind */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 opacity-50 pointer-events-none">
            <JupiterPlanet size={500} />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.25), transparent 60%)",
            }}
          />

          <div className="relative">
            <div className="text-xs uppercase tracking-[0.22em] text-indigo1 mb-4">
              Start your AI workforce
            </div>
            <h2
              className="font-display font-light text-5xl md:text-7xl leading-[1.02] tracking-tight"
              style={{ letterSpacing: "-0.035em" }}
            >
              Stop assigning tasks. <br />
              <span className="text-gradient">Start defining outcomes.</span>
            </h2>
            <p className="mt-6 text-lg text-ink-dim max-w-2xl mx-auto leading-relaxed">
              Deploy your first AI employees in days. Run your business exponentially faster — with
              a workforce that grows on demand.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href="#" className="btn-primary">
                Open Dashboard
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="mailto:hello@jupiterterminal.com" className="btn-ghost">
                Talk to the team
              </a>
            </div>

            <div className="mt-10 text-xs text-ink-mute tracking-[0.22em] uppercase">
              jupiterterminal.com · Get work done.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
