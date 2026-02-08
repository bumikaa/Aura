/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        gold: {
          light: "#F3E5AB",
          DEFAULT: "#D4AF37",
          dark: "#996515",
        },
        glass: "rgba(255, 255, 255, 0.03)",
        "glass-border": "rgba(212, 175, 55, 0.2)",
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
