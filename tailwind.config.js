/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gray: '#344054',
        'light-gray': '#D0D5DD',
      },
    },
  },
  plugins: [],
};
