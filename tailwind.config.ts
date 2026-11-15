import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          void: "#07080B",
          surface: "#0D0F15",
          raised: "#121620",
          card: "#151A26",
          hover: "#1A2130",
          subtle: "#21283B",
        },
        vedic: {
          gold: "#D97706",
          deep: "#B45309",
          amber: "#F59E0B",
          light: "#FDE68A",
          glow: "rgba(217, 119, 6, 0.15)",
        },
        titanium: {
          pure: "#FFFFFF",
          primary: "#F1F3F7",
          secondary: "#949DAE",
          muted: "#5E6778",
          faint: "#373E4D",
        },
        border: {
          subpixel: "rgba(255, 255, 255, 0.07)",
          "subpixel-hover": "rgba(255, 255, 255, 0.15)",
          "subpixel-active": "rgba(217, 119, 6, 0.4)",
          gold: "rgba(217, 119, 6, 0.25)",
        },
        cell: {
          i: {
            DEFAULT: "#6366F1",
            surface: "rgba(99, 102, 241, 0.08)",
            border: "rgba(99, 102, 241, 0.22)",
            text: "#A5B4FC",
          },
          e: {
            DEFAULT: "#D97706",
            surface: "rgba(217, 119, 6, 0.08)",
            border: "rgba(217, 119, 6, 0.22)",
            text: "#FDE68A",
          },
          earth: {
            DEFAULT: "#10B981",
            surface: "rgba(16, 185, 129, 0.08)",
            border: "rgba(16, 185, 129, 0.22)",
            text: "#6EE7B7",
          },
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        serif: [
          '"Playfair Display"',
          '"Cormorant Garamond"',
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
        mono: [
          '"JetBrains Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        "subpixel": "0 0 0 1px rgba(255, 255, 255, 0.07)",
        "subpixel-lg": "0 16px 40px -16px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.07)",
        "vedic-glow": "0 0 35px -8px rgba(217, 119, 6, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
