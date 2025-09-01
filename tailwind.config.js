/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', 
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        creamy : {
          DEFAULT: '#C09891',
          light: '#F4DBD8',
          gray: '#BEA8A7',
          md: '#775144'
        },
        success: '#7EE081'
      }
    },
  },
  plugins: [],
}

