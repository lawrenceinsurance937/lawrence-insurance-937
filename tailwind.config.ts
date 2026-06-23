import type { Config } from "tailwindcss";

// Colors resolve from CSS variables (RGB channel triplets) so the whole palette
// can be swapped at runtime via a theme class on <html>. See globals.css for the
// .theme-warm (GlobalGuard) and .theme-blue (Classic) definitions.
const rgb = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // navy = brand band/heading color · gold = CTA accent · teal = support accent
        navy: {
          DEFAULT: rgb("--c-navy"),
          900: rgb("--c-navy-900"),
          800: rgb("--c-navy-800"),
          700: rgb("--c-navy-700"),
        },
        teal: {
          DEFAULT: rgb("--c-teal"),
          600: rgb("--c-teal-600"),
          500: rgb("--c-teal-500"),
        },
        gold: {
          DEFAULT: rgb("--c-gold"),
          400: rgb("--c-gold-400"),
          600: rgb("--c-gold-600"),
        },
        cream: rgb("--c-cream"),
        ink: rgb("--c-ink"),
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 6px 24px -10px rgba(20,60,48,0.20)",
        lift: "0 20px 55px -14px rgba(20,60,48,0.30)",
      },
      borderRadius: {
        xl2: "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
