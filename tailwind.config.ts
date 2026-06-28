import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-2": "var(--bg-2)",
        ink: "var(--ink)",
        "ink-dim": "var(--ink-dim)",
        "ink-mute": "var(--ink-mute)",
        line: "var(--line)",
        card: "var(--card)",
        indigo1: "var(--indigo-1)",
        indigo2: "var(--indigo-2)",
        violet1: "var(--violet-1)",
        coral1: "var(--coral-1)",
        coral2: "var(--coral-2)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, var(--indigo-1) 0%, var(--violet-1) 45%, var(--coral-1) 100%)",
        "brand-radial":
          "radial-gradient(ellipse at 50% -10%, rgba(99,102,241,0.25), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 80px -10px rgba(99,102,241,0.55)",
        "glow-soft": "0 0 60px -20px rgba(139,125,255,0.5)",
      },
      animation: {
        "spin-slow": "spin 28s linear infinite",
        float: "float 8s ease-in-out infinite",
        "fade-up": "fadeUp 0.9s ease-out both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
