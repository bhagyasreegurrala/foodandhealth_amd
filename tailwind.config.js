/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#EB5757', // Foody Red
          dark: '#D84343',
          light: '#FF7A7A',
        },
        secondary: {
          DEFAULT: '#333333', // Deep charcoal
          dark: '#1A1A1A',
          light: '#4F4F4F',
        },
        background: '#FFFFFF',
        accent: '#F2C94C', // Sunny Yellow for badges
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.1))',
      }
    },
  },
  plugins: [],
}
