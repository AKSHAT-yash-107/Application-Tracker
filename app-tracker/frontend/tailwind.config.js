/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#f4f3f0',
          100: '#e8e7e2',
          200: '#d0cfc8',
          300: '#b0afa6',
          400: '#888880',
          500: '#6b6b63',
          600: '#55554e',
          700: '#444440',
          800: '#2e2e2b',
          900: '#1a1a18',
          950: '#0d0d0c',
        },
        accent: {
          DEFAULT: '#e85d26',
          light: '#f4845a',
          dark: '#c44a1a',
        }
      }
    },
  },
  plugins: [],
}
