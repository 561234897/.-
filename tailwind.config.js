/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        waraq: {
          soft: '#e8f1f8',
          primary: '#1b4b71',
          secondary: '#0d5f4a',
          accent: '#f7b267',
          bg: '#f5f8fa',
          dark: '#0b1724',
        },
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
        sans: ['Roboto', 'Open Sans', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px rgba(17, 46, 78, 0.17)',
      },
    },
  },
  plugins: [],
};
