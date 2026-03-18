/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4332',
          dark: '#081C15',
          light: '#2D6A4F',
        },
        accent: {
          DEFAULT: '#F5A623',
          light: '#FFC107',
        },
        background: '#F8F7F4',
        text: {
          primary: '#1A1A1A',
          secondary: '#6B7280',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
