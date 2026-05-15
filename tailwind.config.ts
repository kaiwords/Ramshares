import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        paper: {
          DEFAULT: '#f7f3eb',
          warm:    '#f1ead9',
          deep:    '#ebe1c8',
        },
        ink: {
          50:  '#f7f4ee',
          100: '#ebe5d6',
          200: '#d3cab4',
          300: '#a89e85',
          400: '#7a705a',
          500: '#564e3d',
          600: '#3a3528',
          700: '#26221a',
          800: '#181610',
          900: '#0c0b08',
        },
        accent: {
          DEFAULT: '#8b3a2e',
          dark:    '#6e2c22',
          soft:    '#d6a594',
        },
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
