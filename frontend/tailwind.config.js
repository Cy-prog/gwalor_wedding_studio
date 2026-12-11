/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        cream: '#F4EFE6',
        beige: '#EAE2D6',
        sand: '#DDD2C0',
        gold: {
          DEFAULT: '#8C672B',
          hover: '#735320',
          light: '#C6A46D',
          soft: '#EFE3CE',
        },
        ink: {
          DEFAULT: '#231F1B',
          muted: '#4E463E',
          subtle: '#6D6257',
        },
        whatsapp: {
          DEFAULT: '#1F7A4C',
          hover: '#17603B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
