import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "var(--bai-color-surface)",
          ground: "var(--bai-color-surface)",
          dim: "var(--bai-color-surface-dim)",
          bright: "var(--bai-color-surface-bright)",
        },
        container: {
          lowest: "var(--bai-color-container-lowest)",
          low: "var(--bai-color-container-low)",
          DEFAULT: "var(--bai-color-container)",
          high: "var(--bai-color-container-high)",
          highest: "var(--bai-color-container-highest)",
        },
        primary: {
          DEFAULT: "var(--bai-color-primary)",
          hover: "var(--bai-color-primary-hover)",
          active: "var(--bai-color-primary-active)",
          glow: "var(--bai-color-primary-glow)",
          subtle: "var(--bai-color-primary-subtle)",
        },
        success: {
          DEFAULT: "var(--bai-color-success)",
          subtle: "var(--bai-color-success-subtle)",
        },
        warning: {
          DEFAULT: "var(--bai-color-warning)",
          subtle: "var(--bai-color-warning-subtle)",
        },
        danger: {
          DEFAULT: "var(--bai-color-danger)",
          subtle: "var(--bai-color-danger-subtle)",
        },
        error: {
          DEFAULT: "var(--bai-color-danger)",
        },
        info: {
          DEFAULT: "var(--bai-color-info)",
          subtle: "var(--bai-color-info-subtle)",
        },
        text: {
          primary: "var(--bai-color-text-primary)",
          secondary: "var(--bai-color-text-secondary)",
          muted: "var(--bai-color-text-muted)",
          onAccent: "var(--bai-color-text-on-accent)",
        },
        border: {
          subtle: "var(--bai-color-border-subtle)",
          medium: "var(--bai-color-border-medium)",
          strong: "var(--bai-color-border-strong)",
          accent: "var(--bai-color-border-accent)",
        },
      },
      fontFamily: {
        display: ["'Clash Display'", "var(--bai-font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "var(--bai-font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "var(--bai-font-mono)", "monospace"],
      },
      borderRadius: {
        badge: "var(--bai-radius-xs)",
        subtle: "var(--bai-radius-sm)",
        card: "var(--bai-radius-lg)",
        pill: "var(--bai-radius-full)",
      },
      boxShadow: {
        card: "var(--bai-shadow-card)",
        elevated: "var(--bai-shadow-elevated)",
        glow: "var(--bai-glow-primary)",
      },
      transitionDuration: {
        fast: "120ms",
        normal: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;
