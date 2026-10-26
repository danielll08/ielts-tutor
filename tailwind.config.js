const harmony = require('./src/lib/harmonyPalette.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        ...harmony,
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: '#f6ece3',
          100: '#f0dccd',
          200: '#e8c9b4',
          300: '#d9a588',
          400: '#c47f5c',
          500: '#bb7049',
          600: '#b0643f',
          700: '#8f4f31',
          800: '#6f3f29',
          900: '#523020',
          950: '#33201a',
        },
        // Terracotta brand palette (same values as primary)
        brand: {
          50: '#f6ece3',
          100: '#f0dccd',
          200: '#e8c9b4',
          300: '#d9a588',
          400: '#c47f5c',
          500: '#bb7049',
          600: '#b0643f',
          700: '#8f4f31',
          800: '#6f3f29',
          900: '#523020',
          950: '#33201a',
        }
      },
    },
  },
  plugins: [],
};
