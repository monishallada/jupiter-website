"use client";

import { useEffect, useState } from "react";
import JupiterPlanet from "./JupiterPlanet";
import Wordmark from "./Wordmark";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-5 md:px-8 flex items-center justify-between rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(10,8,22,0.72)] backdrop-blur-xl border border-[var(--line)] py-2 px-3 md:px-5"
            : "py-2"
        }`}
      >
        <a href="#" className="flex items-center gap-2 group">
          <JupiterPlanet size={34} animate={false} />
          <Wordmark size="sm" className="text-ink" />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-dim">
          <a href="#how" className="hover:text-ink transition-colors">How it works</a>
          <a href="#workforce" className="hover:text-ink transition-colors">AI Workforce</a>
          <a href="#pricing" className="hover:text-ink transition-colors">Pricing</a>
          <a href="#market" className="hover:text-ink transition-colors">Vision</a>
        </nav>

        <div className="flex items-center gap-2">
          <a href="#" className="hidden sm:inline-flex btn-ghost text-sm py-2 px-4">Sign in</a>
          <a href="#cta" className="btn-primary text-sm py-2 px-4">
            Open Dashboard
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
