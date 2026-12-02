/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        surface: {
          dark: "#070B12",
          card: "#0D131F",
          light: "#F8FAFC",
        },
        accent: {
          DEFAULT: "#06B6D4",
          bright: "#22D3EE",
          deep: "#0891B2",
        },
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(34, 211, 238, 0.25)",
        "glow-sm": "0 0 24px -8px rgba(34, 211, 238, 0.2)",
      },
    },
  },
  plugins: [],
};
