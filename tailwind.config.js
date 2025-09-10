/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    darkMode: 'class', // or 'media'
    theme: {
      extend: {
        fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        '2xl': '1rem',
      },
      },
    },
    plugins: [],
  }
  