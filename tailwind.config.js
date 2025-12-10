/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // Enable manual dark mode toggle
  content: [
    './src/pages/**/*.tsx',
    './src/components/**/*.tsx',
    './src/layouts/**/*.tsx',
  ],
  theme: {
    extend: {
      colors: {
        // Semantic colors that adapt or can be used with dark: prefix
        dark: {
          bg: '#030712', 
          card: '#0f172a',
          border: '#1e293b',
        },
        light: {
          bg: '#f8fafc',
          card: '#ffffff',
          border: '#e2e8f0',
        },
        primary: {
          500: '#6366f1',
          400: '#818cf8',
        }
      },
      animation: {
        'blob': 'blob 10s infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        shimmer: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
}
