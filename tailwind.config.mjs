/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'p-gold': {
          light: '#D4AF37',
          DEFAULT: '#D4AF37',
          dark: '#B8860B',
        },
        'p-slate-dark': '#1a202c',
        'p-dark-bg': '#0f1419',
        'p-light-bg': '#f8f9fa',
        'p-light-text': '#6b7280',
        'p-dark-text': '#e5e7eb',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8860B 100%)',
      },
    },
  },
  plugins: [],
};
