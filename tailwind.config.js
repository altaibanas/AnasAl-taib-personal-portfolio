/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#07080A',
        carbon: '#0E1015',
        carbonHover: '#14171F',
        alabaster: '#F4F3EF',
        slateTech: '#8E929F',
        paper: '#F6F4EE',
        paperElevated: '#ECE9E0',
        ink: '#0E1015',
        inkMuted: '#525663',
        copper: {
          DEFAULT: '#E07A38',
          hover: '#F08C4B',
        },
        live: '#10B981',
      },
      fontFamily: {
        display: ['"Syne"', '"Readex Pro"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Readex Pro"', 'system-ui', 'sans-serif'],
        arabic: ['"Readex Pro"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
