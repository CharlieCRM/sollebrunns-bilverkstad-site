/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        garage: {
          dark: '#1C1C1E',
          mid: '#2C2C2E',
          light: '#3A3A3C',
        },
        accent: {
          warm: '#D4531A',
          'warm-light': '#E8753A',
        },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        display: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
