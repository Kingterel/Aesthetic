/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blush: '#E8B4B8',
          nude: '#F5D6D8',
          gold: '#D4A373',
          beige: '#FAF6F2',
          dark: '#C4848A',
          text: '#4A4A4A',
          bg: '#FFFFFF'
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px 0 rgba(232, 180, 184, 0.15)',
      }
    },
  },
  plugins: [],
}
