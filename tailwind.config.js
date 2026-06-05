/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coal: "#0c0b0a",
        graphite: "#171514",
        ash: "#2b2724",
        brass: "#c59b63",
        smoke: "#ece7de",
        bone: "#f8f4ec"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 20px 80px rgba(197, 155, 99, 0.18)"
      }
    }
  },
  plugins: []
};
