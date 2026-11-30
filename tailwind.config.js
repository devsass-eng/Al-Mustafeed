/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        primary: {
          DEFAULT: '#1a5c2e',
          light:   '#236b38',
          dark:    '#0f3a1c',
        },
        gold: {
          DEFAULT: '#c9a84c',
          light:   '#e2c26e',
          dark:    '#a07a2a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Playfair Display', 'Georgia', 'serif'],
        arabic: ['Amiri', 'serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('/images/pc hero section.jpg')",
        'hero-mobile': "url('/images/on phone hero section.jpg')",
      },
    },
  },
  plugins: [],
}

