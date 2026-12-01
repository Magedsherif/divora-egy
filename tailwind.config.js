/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'Cairo', 'sans-serif'],
        sans: ['Space Grotesk', 'Cairo', 'sans-serif'],
        arabic: ['Cairo', 'Space Grotesk', 'sans-serif'],
      },
      colors: {
        obsidian: '#060608',
        surface: '#111116',
        violetGlow: '#9333EA',
        violetBright: '#A855F7',
      },
    },
  },
  plugins: [],
};
