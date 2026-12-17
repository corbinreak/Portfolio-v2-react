/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // the site is dark-only; keep the class for future use
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        subtle: "rgb(var(--subtle) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          hover: "rgb(var(--accent-hover) / <alpha-value>)",
          subtle: "rgb(var(--accent-subtle) / <alpha-value>)",
          fg: "rgb(var(--accent-fg) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover: "rgb(var(--brand-hover) / <alpha-value>)",
          subtle: "rgb(var(--brand-subtle) / <alpha-value>)",
        },
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        focus: "rgb(var(--focus) / <alpha-value>)",
        success: "rgb(var(--success) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      fontSize: {
        display: [
          "3.5rem",
          {
            lineHeight: "3.75rem",
            letterSpacing: "-0.025em",
            fontWeight: "700",
          },
        ],
        "display-sm": [
          "2.5rem",
          {
            lineHeight: "2.75rem",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
        h1: [
          "2.5rem",
          { lineHeight: "3rem", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        h2: [
          "2rem",
          {
            lineHeight: "2.5rem",
            letterSpacing: "-0.015em",
            fontWeight: "600",
          },
        ],
        h3: [
          "1.5rem",
          { lineHeight: "2rem", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        h4: ["1.25rem", { lineHeight: "1.75rem", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.875rem" }],
        body: ["1rem", { lineHeight: "1.625rem" }],
        small: ["0.875rem", { lineHeight: "1.25rem", fontWeight: "500" }],
        eyebrow: [
          "0.75rem",
          { lineHeight: "1rem", letterSpacing: "0.08em", fontWeight: "500" },
        ],
      },
      maxWidth: { container: "75rem", prose: "42rem" },
      borderRadius: { sm: "6px", md: "10px", lg: "16px", xl: "24px" },
      boxShadow: {
        card: "0 1px 0 rgb(255 255 255 / 0.02), 0 1px 2px rgb(0 0 0 / 0.4)",
        "led-glow":
          "0 0 0 1px rgb(168 85 247 / 0.25), 0 0 32px -6px rgb(168 85 247 / 0.45), 0 0 64px -16px rgb(59 130 246 / 0.35), 0 18px 40px -20px rgb(0 0 0 / 0.8)",
        "btn-glow": "0 0 24px -4px rgb(255 77 87 / 0.55)",
        pop: "0 12px 40px -12px rgb(0 0 0 / 0.6)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
        slow: "300ms",
        reveal: "600ms",
      },
      transitionTimingFunction: {
        standard: "cubic-bezier(0.2, 0, 0, 1)",
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        in: "cubic-bezier(0.4, 0, 1, 1)",
      },
      keyframes: {
        "route-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "route-in": "route-in 200ms cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
