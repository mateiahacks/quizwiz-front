/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
      colors: {
        gray: '#344054',
        'regular-gray': '#667085',
        purple: '#4B69FD',
        danger: '#F04438',
        orange: '#FF5613',
        'dark-gray': '#475467',
        'light-gray': '#D0D5DD',
        'medium-gray': '#98A2B3',
      },
    },
  },
  plugins: [],
};
