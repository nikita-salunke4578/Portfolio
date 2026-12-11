import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAF9F6",
        surface: "#FFFFFF",
        charcoal: "#1E293B",
        muted: "#64748B",
        sage: {
          DEFAULT: "#4F772D",
          dark: "#3B5B20",
          soft: "#EEF4EA",
          border: "#D4E2CA",
        },
        emerald: {
          soft: "#10B981",
        },
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(30, 41, 59, 0.04), 0 4px 16px -2px rgba(30, 41, 59, 0.04)",
        "card-hover": "0 12px 32px -8px rgba(79, 119, 45, 0.12), 0 4px 12px -2px rgba(30, 41, 59, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
