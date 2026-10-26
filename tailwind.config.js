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
        display: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      colors: {
        ...harmony,
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: '#f2fce8',
          100: '#e2f8cc',
          200: '#c6eea0',
          300: '#a5e57a',
          400: '#7ed957',
          500: '#6fd12a',
          600: '#58cc02',
          700: '#46a302',
          800: '#3e9102',
          900: '#2f6e02',
          950: '#1c4201',
        },
        // Green brand palette (same values as primary)
        brand: {
          50: '#f2fce8',
          100: '#e2f8cc',
          200: '#c6eea0',
          300: '#a5e57a',
          400: '#7ed957',
          500: '#6fd12a',
          600: '#58cc02',
          700: '#46a302',
          800: '#3e9102',
          900: '#2f6e02',
          950: '#1c4201',
        }
      },
    },
  },
  plugins: [],
};
