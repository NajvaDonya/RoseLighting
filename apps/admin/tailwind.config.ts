import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        paper: "rgb(var(--color-paper) / <alpha-value>)",
        sand: "rgb(var(--color-sand) / <alpha-value>)",
        line: "rgb(var(--color-line) / 0.1)",
        "line-strong": "rgb(var(--color-line-strong) / 0.16)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        gold: "rgb(var(--color-gold) / <alpha-value>)",
        "gold-deep": "rgb(var(--color-gold-deep) / <alpha-value>)",
        teal: {
          950: "rgb(var(--color-teal-950) / <alpha-value>)",
          900: "rgb(var(--color-teal-900) / <alpha-value>)",
          800: "rgb(var(--color-teal-800) / <alpha-value>)",
          700: "rgb(var(--color-teal-700) / <alpha-value>)",
          600: "rgb(var(--color-teal-600) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(2, 26, 36, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
