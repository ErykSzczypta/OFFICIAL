/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#db9c0d',
        'gold-dark': '#c4890c',
        'black-matte': '#0A0A0A',
        'gray-950': '#0F0F0F',
        'gray-900': '#1A1A1A',
        'gray-800': '#2A2A2A',
        'gray-700': '#3A3A3A',
        'gray-600': '#4A4A4A',
      },
      fontFamily: {
        'serif': ['DM Serif Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
      },
    },
  },
  plugins: [],
};