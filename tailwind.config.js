/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // "ink" = surfaces, light -> lighter (kept the name for minimal diffs from the prior theme)
        ink: {
          950: '#ffffff',
          900: '#f4f1fb',
          800: '#ffffff',
          700: '#e9e3f8',
          600: '#dad0f4',
          500: '#b3a6e0',
          400: '#a89bc9',
        },
        // primary accent: warm violet
        amber: {
          400: '#8f7ef9',
          500: '#6d5ae8',
          600: '#5641c9',
        },
        // secondary accent: coral, used for high-priority / warm highlights
        coral: {
          400: '#ff9376',
          500: '#ff7a56',
          600: '#e85f3b',
        },
        // "mist" = text, light -> dark (kept the name for minimal diffs from the prior theme)
        mist: {
          100: '#241f3d',
          200: '#362f57',
          300: '#5b5480',
          400: '#7d76a0',
          500: '#a39dc2',
        },
      },
      fontFamily: {
        display: ['"Vazirmatn"', 'sans-serif'],
        body: ['"Vazirmatn"', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 1px 2px rgba(108,92,231,0.05), 0 12px 28px -14px rgba(108,92,231,0.28)',
      },
      borderRadius: {
        xl: '0.85rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
}
