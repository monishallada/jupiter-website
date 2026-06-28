"use client";

type Props = {
  size?: number;
  className?: string;
  animate?: boolean;
};

/**
 * Jupiter brand mark — saturn-like planet with twin rings.
 * Indigo→violet→coral gradient, dark side rendering, glow halo.
 */
export default function JupiterPlanet({ size = 380, className = "", animate = true }: Props) {
  const s = size;
  return (
    <div
      className={className}
      style={{ width: s, height: s, position: "relative", display: "inline-block" }}
    >
      {/* Outer ambient glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "-12%",
          background:
            "radial-gradient(circle at 50% 50%, rgba(99,102,241,0.32), rgba(139,125,255,0.18) 35%, transparent 65%)",
          filter: "blur(28px)",
          pointerEvents: "none",
        }}
      />

      <svg
        viewBox="0 0 400 400"
        width={s}
        height={s}
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "relative", display: "block", overflow: "visible" }}
      >
        <defs>
          {/* Sphere body gradient (purple-blue to coral on lit side) */}
          <radialGradient id="jp-sphere" cx="35%" cy="32%" r="78%">
            <stop offset="0%" stopColor="#b9a8ff" />
            <stop offset="22%" stopColor="#8b7dff" />
            <stop offset="48%" stopColor="#6366f1" />
            <stop offset="70%" stopColor="#3b2f8a" />
            <stop offset="100%" stopColor="#15102e" />
          </radialGradient>

          {/* Coral highlight band — shows on the right side of the sphere */}
          <radialGradient id="jp-coral" cx="78%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#ffd3b3" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f3a481" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f3a481" stopOpacity="0" />
          </radialGradient>

          {/* Ring gradient — indigo to violet to coral */}
          <linearGradient id="jp-ring-front" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="55%" stopColor="#8b7dff" />
            <stop offset="100%" stopColor="#f3a481" />
          </linearGradient>

          {/* Coral back ring */}
          <linearGradient id="jp-ring-back" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#8b7dff" />
            <stop offset="55%" stopColor="#f3a481" />
            <stop offset="100%" stopColor="#ffd3b3" />
          </linearGradient>

          {/* Band gradient (for surface stripes) */}
          <linearGradient id="jp-band" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#15102e" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#15102e" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#15102e" stopOpacity="0.0" />
          </linearGradient>

          {/* Mask the body so stripes stay on sphere */}
          <clipPath id="jp-clip">
            <circle cx="210" cy="200" r="110" />
          </clipPath>
        </defs>

        {/* Back half of ring (behind sphere) */}
        <g
          style={
            animate
              ? { transformOrigin: "200px 200px", animation: "ringSpin 36s linear infinite" }
              : undefined
          }
        >
          <ellipse
            cx="200"
            cy="210"
            rx="180"
            ry="44"
            fill="none"
            stroke="url(#jp-ring-back)"
            strokeWidth="6"
            transform="rotate(-22 200 210)"
            opacity="0.85"
            strokeLinecap="round"
            strokeDasharray="560 60"
          />
        </g>

        {/* Sphere */}
        <g style={animate ? { animation: "float 9s ease-in-out infinite" } : undefined}>
          <circle cx="210" cy="200" r="110" fill="url(#jp-sphere)" />
          {/* Coral highlight overlay */}
          <circle cx="210" cy="200" r="110" fill="url(#jp-coral)" />

          {/* Surface bands */}
          <g clipPath="url(#jp-clip)" opacity="0.55">
            <rect x="100" y="148" width="220" height="10" fill="url(#jp-band)" />
            <rect x="100" y="174" width="220" height="8" fill="url(#jp-band)" />
            <rect x="100" y="198" width="220" height="12" fill="url(#jp-band)" />
            <rect x="100" y="226" width="220" height="8" fill="url(#jp-band)" />
            <rect x="100" y="252" width="220" height="10" fill="url(#jp-band)" />
          </g>

          {/* Dark-side shadow */}
          <circle cx="244" cy="200" r="110" fill="rgba(8,5,28,0.55)" />

          {/* Specular highlight */}
          <ellipse cx="172" cy="160" rx="34" ry="18" fill="rgba(255,255,255,0.18)" />
        </g>

        {/* Front ring (in front of sphere) */}
        <g
          style={
            animate
              ? { transformOrigin: "200px 200px", animation: "ringSpinReverse 28s linear infinite" }
              : undefined
          }
        >
          <ellipse
            cx="200"
            cy="218"
            rx="178"
            ry="42"
            fill="none"
            stroke="url(#jp-ring-front)"
            strokeWidth="10"
            transform="rotate(-22 200 218)"
            opacity="0.95"
            strokeLinecap="round"
            strokeDasharray="220 800"
            strokeDashoffset="-40"
          />
          {/* small moonlet */}
          <circle cx="372" cy="174" r="6" fill="#ffd3b3" />
        </g>
      </svg>
    </div>
  );
}
