import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kavach: {
          primary: "#C2410C",
          secondary: "#EA580C",
          accent: "#F97316",
          dark: "#1C1917",
          warm: "#FEF3C7",
          cream: "#FFFBEB",
        },
      },
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "sos-glow": "sos-glow 1.5s ease-in-out infinite alternate",
      },
      keyframes: {
        "sos-glow": {
          "0%": { boxShadow: "0 0 20px rgba(234, 88, 12, 0.5)" },
          "100%": { boxShadow: "0 0 40px rgba(234, 88, 12, 0.9)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
