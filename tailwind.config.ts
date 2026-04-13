import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", "sans-serif"],
        body: ["'Cabinet Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        obsidian: {
          DEFAULT: "#090B11",
          50: "#f0f1f4",
          100: "#d8dae3",
          200: "#b0b4c7",
          300: "#888fab",
          400: "#60698f",
          500: "#384373",
          600: "#283060",
          700: "#1a1f4a",
          800: "#0e1234",
          900: "#090B11",
        },
        volt: {
          DEFAULT: "#C8FF00",
          50: "#f4ffe0",
          100: "#e5ffb3",
          200: "#d1ff80",
          300: "#C8FF00",
          400: "#aadc00",
          500: "#8ab800",
          600: "#6a9400",
          700: "#4c7000",
          800: "#304c00",
          900: "#182800",
        },
        aurora: "#7B61FF",
        plasma: "#FF6B6B",
        ice: "#A8EDEA",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(200,255,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,0,0.03) 1px, transparent 1px)",
        "glow-radial":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(200,255,0,0.15), transparent)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
      },
      backgroundSize: {
        "grid-size": "60px 60px",
      },
      boxShadow: {
        "volt-glow": "0 0 30px rgba(200,255,0,0.3), 0 0 60px rgba(200,255,0,0.1)",
        "volt-sm": "0 0 10px rgba(200,255,0,0.2)",
        "aurora-glow": "0 0 30px rgba(123,97,255,0.4)",
        card: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.12)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        "pulse-volt": "pulseVolt 2s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "scan": "scan 3s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        pulseVolt: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(200,255,0,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(200,255,0,0.6)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
