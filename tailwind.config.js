/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./*.html", "./docs/**/*.html"],
  theme: {
    extend: {
      fontFamily: {
        // Keep existing `font-inter` class, but use a safe system stack (offline).
        inter: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "Noto Sans",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(15, 23, 42, 0.18)",
      },
    },
  },
  plugins: [],
};

