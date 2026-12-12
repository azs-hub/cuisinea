/** @type {import('tailwindcss').Config} */
import colors from 'tailwindcss/colors'

export default {
  content: ['./src/**/*.{html,js,ts,vue}', './components/**/*.{html,js,vue}', './index.html'],
  theme: {
    extend: {
      // Cuisinea v2 design tokens
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        field: '14px',
        card: '20px',
        panel: '24px',
        hero: '32px',
      },
      boxShadow: {
        float: '0 12px 32px rgba(43, 29, 34, 0.12)',
      },
      maxWidth: {
        page: '1200px',
      },
    },
    colors: {
      transparent: 'transparent',
      current: '#592a37',
      black: colors.black,
      red: colors.red,
      slate: colors.slate,
      white: colors.white,
      gray: colors.slate,
      green: colors.emerald,
      purple: colors.violet,
      yellow: colors.amber,
      pink: colors.pink,
      cuisinea: {
        50: '#faf5f7',
        100: '#f7ecf1',
        200: '#f0dae4',
        300: '#e6bbcd',
        400: '#d591ac',
        500: '#c56f8e',
        600: '#b05270',
        700: '#964059',
        800: '#7d374a',
        900: '#592a37',
      },
      // v2: page, text and line colours
      cream: '#FBF8F6',
      ink: '#2B1D22',
      muted: '#6B5A60',
      line: {
        DEFAULT: '#EADFE2',
        light: '#F1E8EA',
        strong: '#D9C9CE',
        field: '#8C7A81',
      },
      sage: {
        50: '#E8EFE4',
        700: '#3F5A3A',
        800: '#2F4A2B',
      },
      // v2: colour placeholders used instead of dish photos
      tint: {
        rose: '#E9C4D2',
        leaf: '#CFE0C4',
        sand: '#F2D9B8',
        lilac: '#D8CBE3',
        butter: '#F4E2A8',
        clay: '#E3B9A6',
        oat: '#EFE7DC',
      },
    },
  },
  plugins: [],
}
