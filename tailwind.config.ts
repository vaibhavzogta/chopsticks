import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F3EE",
        surface: "#FDFBF8",
        primary: "#3A2C24",
        accent: "#8B5E3C",
        secondary: "#C7A17A",
        muted: "#6E6258",
        ink: "#241B15",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "-0.02em",
        wide2: "0.18em",
        wide3: "0.3em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(0,0,0,0.14)",
        glow: "0 0 0 1px rgba(199,161,122,0.35), 0 30px 80px -30px rgba(139,94,60,0.45)",
        card: "0 24px 70px -30px rgba(58,44,36,0.35)",
      },
      backdropBlur: {
        glass: "24px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%,-2%,0) scale(1.08)" },
        },
        floatY: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-16px,0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        gradientShift: "gradientShift 15s ease-in-out infinite",
        floatY: "floatY 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        pulseRing: "pulseRing 2.4s cubic-bezier(.22,1,.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
