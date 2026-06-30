/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#06070C",
          900: "#0B0E14",
          800: "#11151F",
          700: "#1A2030",
          600: "#262E42",
        },
        ink: {
          50: "#F7F8FA",
          200: "#C9CEDB",
          400: "#8A92A6",
        },
        signal: {
          indigo: "#6366F1",
          cyan: "#22D3EE",
          amber: "#F5A623",
          rose: "#FB7185",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "signal-gradient": "linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)",
        "amber-gradient": "linear-gradient(135deg, #F5A623 0%, #FB7185 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(99,102,241,0.45)",
        "glow-cyan": "0 0 40px -10px rgba(34,211,238,0.45)",
        card: "0 8px 30px -12px rgba(0,0,0,0.5)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        blink: "blink 1s steps(1) infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
