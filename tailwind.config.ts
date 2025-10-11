import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#00FFB2",
          hover: "#00CC8E",
          light: "#7AFFD1",
          dark: "#008C62",
        },
        secondary: {
          DEFAULT: "#6E4AFF",
          hover: "#5735FF",
          light: "#9B82FF",
          dark: "#4C2BDB",
        },
        background: {
          primary: "#0A0F1E",
          secondary: "#141B2D",
        },
        accent: {
          blue: "#00F0FF",
          pink: "#FF00E5",
          yellow: "#FFE600",
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 255, 178, 0.3)",
        "glow-strong": "0 0 30px rgba(0, 255, 178, 0.5)",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 10px rgba(0, 255, 178, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(110, 74, 255, 0.5)" },
        },
        "gradient-flow": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        glow: "glow 1.5s ease-in-out infinite alternate",
        "gradient-flow": "gradient-flow 3s ease infinite",
        float: "float 3s ease-in-out infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;