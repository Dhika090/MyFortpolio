/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./Components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        "custom-light": "0 10px 30px -10px rgba(15, 23, 42, 0.08)",
        "custom-dark": "0 10px 35px -10px rgba(0, 0, 0, 0.65)",
      },
      colors: {
        dark: {
          DEFAULT: "#020617",
          100: "#0b1120",
          200: "#111827",
          300: "#1e293b",
          500: "#0f172a",
          700: "#334155",
        },
      },
    },
  },
  plugins: [],
};
