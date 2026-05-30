import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fdfaf0",
          100: "#faf3d6",
          200: "#f5e6a8",
          300: "#efd275",
          400: "#e8bc42",
          500: "#d4a017",
          600: "#b8860b",
          700: "#946a08",
          800: "#7a560b",
          900: "#66470e",
        },
        cream: {
          50: "#fefefe",
          100: "#fdfcf8",
          200: "#faf7f0",
          300: "#f5f0e4",
          400: "#ede5d0",
          500: "#e0d4b4",
        },
        rose: {
          blush: "#f9e8e8",
          soft: "#f2d0d0",
          muted: "#e8b4b4",
        },
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        raleway: ["var(--font-raleway)", "sans-serif"],
        lora: ["var(--font-lora)", "Georgia", "serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "fade-in": "fadeIn 1.5s ease-out forwards",
        "slide-up": "slideUp 1s ease-out forwards",
        "particle": "particle 8s linear infinite",
        "heartbeat": "heartbeat 1.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212, 160, 23, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(212, 160, 23, 0.8)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(40px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        particle: {
          "0%": { transform: "translateY(100vh) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100px) rotate(720deg)", opacity: "0" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
        },
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #d4a017 0%, #f5e6a8 50%, #d4a017 100%)",
        "cream-gradient": "linear-gradient(180deg, #fdfcf8 0%, #faf3d6 100%)",
        "velvet": "linear-gradient(135deg, #1a0a00 0%, #2d1503 50%, #1a0a00 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
