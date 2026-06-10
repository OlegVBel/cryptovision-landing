/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#4169e1',
        accent: '#4f9af2',
        dark: '#060a16',
        'dark-card': '#050c1d',
        'text-light': '#ecf0fc',
      },
    },
  },
  plugins: [],
}

