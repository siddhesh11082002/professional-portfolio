// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fillProgress: {
          'from': { 'stroke-dashoffset': '377' },
        },
        // NEW KEYFRAMES for a professional scale-in effect
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.95)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s ease-out forwards',
        fillProgress: 'fillProgress 1.5s ease-out forwards 0.5s',
        // NEW ANIMATION UTILITY
        scaleIn: 'scaleIn 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}