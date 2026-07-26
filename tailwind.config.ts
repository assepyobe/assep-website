import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f6fcf5",
          100: "#ecf7ea",
          200: "#cde8c7",
          300: "#9cd597",
          400: "#66b765",
          500: "#459849",
          600: "#2a7a34",
          700: "#1f5c28",
          800: "#17451f",
          900: "#123318",
        },
        gold: {
          50: "#fff9ed",
          100: "#fff4d6",
          200: "#ffe7a9",
          300: "#ffdb7d",
          400: "#ffd04d",
          500: "#facb33",
          600: "#d3a119",
          700: "#9a760f",
          800: "#6d520b",
          900: "#4b3807",
        },
        deepred: {
          50: "#f9e7e7",
          100: "#f1c8c8",
          200: "#e59999",
          300: "#d86c6c",
          400: "#c64040",
          500: "#a82626",
          600: "#821f1f",
          700: "#611919",
          800: "#461313",
          900: "#32100f",
        },
      },
      boxShadow: {
        soft: "0 25px 60px rgba(12, 29, 12, 0.12)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Poppins", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
