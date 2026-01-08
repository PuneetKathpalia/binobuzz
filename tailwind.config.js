/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brand: {
          50: '#f5f8ff',
          100: '#e8eefc',
          200: '#ced9f8',
          300: '#a5b9f1',
          400: '#7b92e6',
          500: '#5f73d4',
          600: '#4c59b6',
          700: '#3f4891',
          800: '#353d73',
          900: '#2f355f',
        },
      },
      boxShadow: {
        smooth: '0 20px 70px -24px rgba(15, 23, 42, 0.4)',
      },
    },
  },
  plugins: [],
};
