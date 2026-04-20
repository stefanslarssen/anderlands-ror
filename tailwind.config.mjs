/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F2A44',
          50: '#E8EDF2',
          100: '#D1DBE5',
          200: '#A3B7CB',
          300: '#7593B1',
          400: '#476F97',
          500: '#0F2A44',
          600: '#0D2339',
          700: '#0A1C2E',
          800: '#081523',
          900: '#050E18',
        },
        accent: {
          DEFAULT: '#B87333',
          50: '#F7EDE4',
          100: '#EFDBC9',
          200: '#DFB793',
          300: '#CF935D',
          400: '#C48346',
          500: '#B87333',
          600: '#935C29',
          700: '#6E451F',
          800: '#492E14',
          900: '#24170A',
        },
        background: '#F8FAFC',
        text: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
