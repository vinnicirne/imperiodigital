/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        dark: {
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
          600: '#222222',
        },
        primary: {
          DEFAULT: '#ffffff',
          dark: '#a3a3a3',
        },
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #ffffff 0%, #a3a3a3 100%)',
      }
    },
  },
  plugins: [],
}
