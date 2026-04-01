/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f8',
          100: '#d9e4ee',
          200: '#b3c9dd',
          300: '#8daec9',
          400: '#6793b5',
          500: '#4178a1',
          600: '#2E7D9F',
          700: '#1A3A5C',
          800: '#122843',
          900: '#0b192a',
        },
      },
    },
  },
  plugins: [],
}
