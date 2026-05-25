/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f8f8f7',
          100: '#efeeec',
          200: '#d9d7d2',
          300: '#b8b5ad',
          400: '#8b877c',
          500: '#605c52',
          600: '#46433b',
          700: '#2f2d27',
          800: '#1f1d19',
          900: '#141310',
        },
        accent: {
          DEFAULT: '#c2410c',
          soft: '#fdba74',
        },
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.ink.700'),
            '--tw-prose-headings': theme('colors.ink.900'),
            '--tw-prose-links': theme('colors.accent.DEFAULT'),
            '--tw-prose-bold': theme('colors.ink.900'),
            '--tw-prose-quotes': theme('colors.ink.700'),
            '--tw-prose-quote-borders': theme('colors.accent.DEFAULT'),
            '--tw-prose-invert-body': theme('colors.ink.200'),
            '--tw-prose-invert-headings': theme('colors.ink.50'),
            '--tw-prose-invert-links': theme('colors.accent.soft'),
            '--tw-prose-invert-bold': theme('colors.ink.50'),
            '--tw-prose-invert-quotes': theme('colors.ink.200'),
            '--tw-prose-invert-quote-borders': theme('colors.accent.soft'),
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
