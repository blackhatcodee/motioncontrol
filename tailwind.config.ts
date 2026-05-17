import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        panel: "#0d0d0d",
        panelAlt: "#141414",
        border: "#262626",
        accent: "#facc15",
        accentDim: "#a78a1d",
        muted: "#737373",
        text: "#e5e5e5"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(250,204,21,0.6), 0 0 24px -6px rgba(250,204,21,0.35)"
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto"]
      }
    }
  },
  plugins: []
};

export default config;
