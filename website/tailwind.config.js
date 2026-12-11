/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090707',
        charcoal: '#171214',
        champagne: '#D6AD63',
        metallic: '#E7C17C',
        blush: '#EF80AD',
        ivory: '#FFF8F0',
        cream: '#F8F3EF',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', '"Segoe UI"', 'sans-serif'],
        script: ['"Pinyon Script"', 'cursive'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};
