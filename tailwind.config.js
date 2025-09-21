// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Add these new properties for our animations
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fillProgress: {
          'from': { 'stroke-dashoffset': '377' }, // Circumference of the circle
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s ease-out forwards',
        fillProgress: 'fillProgress 1.5s ease-out forwards 0.5s', // 0.5s delay
      },
    },
  },
  plugins: [],
}