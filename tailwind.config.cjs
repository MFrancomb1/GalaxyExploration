/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        space: "#0b1221",
        neon: "#19d3c5"
      },
      boxShadow: {
        glow: "0 0 10px rgba(25, 211, 197, 0.4)"
      }
    }
  },
  plugins: []
};
