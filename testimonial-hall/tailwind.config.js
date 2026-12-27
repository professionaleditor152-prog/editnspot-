/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        wall: '#2C2933',
        page: '#231F29',
        band: '#2A2631',
        ink: '#F2ECE2',
        gold: '#B8893E',
        chip: '#F3B562',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        serif: ['Newsreader', 'serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
