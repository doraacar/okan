/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: '#0f172a',
        slate: '#64748b',
        gold: '#d4af37',
        sage: '#87a96b',
      },
    },
  },
  plugins: [],
};
