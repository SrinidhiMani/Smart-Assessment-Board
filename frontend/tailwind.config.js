/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        mono: ["Fira Code", "monospace"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(10, 14, 24, 0.25)",
      },
    },
  },
  plugins: [],
};

