/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate-teal': {
          DEFAULT: '#0F252A',
          deep: '#0F252A',
          medium: '#1B3B42',
          surface: '#15333A',
          light: '#234C55',
          border: 'rgba(200, 167, 107, 0.25)',
        },
        gold: {
          DEFAULT: '#C8A76B',
          champagne: '#C8A76B',
          light: '#DFCA9B',
          hover: '#B89658',
          dark: '#A68547',
          muted: 'rgba(200, 167, 107, 0.25)',
        },
        cream: {
          DEFAULT: '#F4EFEA',
          marble: '#F4EFEA',
          muted: '#E5DFD7',
        },
        'brand-dark': '#111A1C',
        'brand-body': '#CBD5D4',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
