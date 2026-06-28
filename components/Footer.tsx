import JupiterPlanet from "./JupiterPlanet";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <JupiterPlanet size={36} animate={false} />
            <div>
              <Wordmark size="sm" className="text-ink" />
              <div className="text-[11px] text-ink-mute tracking-[0.16em] uppercase mt-0.5">
                Get work done.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm text-ink-dim">
            <a href="#how" className="hover:text-ink transition-colors">How it works</a>
            <a href="#workforce" className="hover:text-ink transition-colors">Workforce</a>
            <a href="#pricing" className="hover:text-ink transition-colors">Pricing</a>
            <a href="mailto:hello@jupiterterminal.com" className="hover:text-ink transition-colors">Contact</a>
          </div>

          <div className="text-xs text-ink-mute">
            © {new Date().getFullYear()} Jupiter Inc. · jupiterterminal.com
          </div>
        </div>
      </div>
    </footer>
  );
}
