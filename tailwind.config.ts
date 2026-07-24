import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // "TRAVERTEN & PALMİYE GÖLGESİ" — sampled from the real Giza logo
        travertine: "#F6E5D3", // warm stone canvas / background
        surface: "#FBF2E8", // card / surface
        panel: "#FFFFFF", // raised panel
        stone: "#EBD8C2", // deeper stone band
        espresso: "#3B2C1E", // deep contrast band + primary text
        muted: "#8E7B66", // secondary / muted text
        hairline: "#E0CDB4", // fine rules
        palm: "#C3AC8B", // palm-shadow overlay tone (never text)
        bronze: {
          DEFAULT: "#845B27", // primary accent / CTA
          mid: "#A97C3E",
          light: "#C9A874",
        },
      },
      fontFamily: {
        display: ["var(--font-forum)", "serif"],
        body: ["var(--font-hanken)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        warm: "0 18px 45px -20px rgba(132, 91, 39, 0.35)",
        "warm-lift": "0 26px 60px -24px rgba(132, 91, 39, 0.45)",
        soft: "0 10px 30px -18px rgba(59, 44, 30, 0.30)",
      },
      letterSpacing: {
        wordmark: "0.28em",
        label: "0.32em",
      },
      keyframes: {
        "palm-drift": {
          "0%, 100%": { transform: "translate3d(0px, 0px, 0)" },
          "50%": { transform: "translate3d(8px, 6px, 0)" },
        },
      },
      animation: {
        "palm-drift": "palm-drift 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
