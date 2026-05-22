/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1D293E',
          light: '#2d3f5c',
          dark: '#111827',
        },
        accent: {
          DEFAULT: '#00A86B',
          light: '#00c47d',
          dark: '#008a58',
        },
        slate: {
          body: '#5E6877',
          light: '#8a94a4',
          border: '#E2E8F0',
          bg: '#F5F7FA',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
