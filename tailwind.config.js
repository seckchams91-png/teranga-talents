/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mantis: {
          DEFAULT: '#59C749',
          light: '#72D764',
          dark: '#45AA36',
          hover: '#4eb53f',
        },
        milky: {
          DEFAULT: '#FFFDF1',
          muted: 'rgba(255, 253, 241, 0.75)',
          subtle: 'rgba(255, 253, 241, 0.15)',
          border: 'rgba(255, 253, 241, 0.2)',
        },
        teranga: {
          green: '#005B32',
          'green-dark': '#004020',
          'green-deep': '#002D1B',
          'green-darkest': '#001510',
          accent: '#59C749',
          light: '#72D764',
          mantis: '#59C749',
          milky: '#FFFDF1',
          yellow: '#FECB00',
          red: '#E31B23',
          surface: '#071A11',
          'surface-card': '#092418',
        }
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
