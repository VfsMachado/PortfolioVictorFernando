/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#060913',
          card: '#0a1222',
          border: '#162b4d',
          cyan: '#00e5ff',
          emerald: '#00ff88',
          accent: '#7928ca'
        }
      },
      fontFamily: {
        mono: ['"Courier New"', 'Consolas', 'Menlo', 'monospace'],
        sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
