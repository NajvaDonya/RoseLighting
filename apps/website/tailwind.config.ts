import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--color-canvas)",
        paper: "var(--color-paper)",
        sand: "var(--color-sand)",
        teal: {
          950: "var(--color-teal-950)",
          900: "var(--color-teal-900)",
          800: "var(--color-teal-800)",
          700: "var(--color-teal-700)",
          600: "var(--color-teal-600)",
          500: "var(--color-teal-500)",
        },
        gold: {
          DEFAULT: "var(--color-gold)",
          soft: "var(--color-gold-soft)",
          deep: "var(--color-gold-deep)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          soft: "var(--color-ink-soft)",
        },
        mist: "var(--color-mist)",
        line: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
          gold: "var(--color-border-gold)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      fontSize: {
        eyebrow: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.24em" }],
        "display-xl": ["clamp(2.75rem, 6vw, 5.5rem)", { lineHeight: "1.06", letterSpacing: "-0.02em" }],
        "display-1": ["clamp(2.25rem, 4.5vw, 4rem)", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
        "display-2": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "display-3": ["clamp(1.35rem, 2vw, 1.75rem)", { lineHeight: "1.3" }],
        "body-lg": ["1.125rem", { lineHeight: "1.9" }],
        body: ["1rem", { lineHeight: "1.8" }],
        "body-sm": ["0.875rem", { lineHeight: "1.7" }],
      },
      letterSpacing: {
        brand: "0.24em",
        wide2: "0.14em",
      },
      borderRadius: {
        card: "1.25rem",
        image: "1.5rem",
        panel: "2rem",
      },
      boxShadow: {
        soft: "0 18px 40px -28px rgba(2, 26, 36, 0.28)",
        luxe: "0 30px 60px -30px rgba(2, 26, 36, 0.25)",
        deep: "0 50px 90px -45px rgba(2, 26, 36, 0.38)",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.16, 1, 0.3, 1)",
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        450: "450ms",
        900: "900ms",
      },
      maxWidth: {
        shell: "80rem",
      },
      aspectRatio: {
        portrait: "4 / 5",
        editorial: "3 / 2",
        tall: "3 / 4",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        glow: "glow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
