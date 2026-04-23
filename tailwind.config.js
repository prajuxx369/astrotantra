/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#04040a', // deep cosmic 
        card: 'rgba(12, 12, 24, 0.7)', // dark nebula
        primary: {
          DEFAULT: '#d4af37', // Gold 
          hover: '#e8c85c'
        },
        accent: {
          DEFAULT: '#5a3b8c',
          hover: '#734caa'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cinzel', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 30s linear infinite',
      }
    },
  },
  plugins: [],
}
