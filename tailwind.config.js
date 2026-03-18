/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Jost', 'sans-serif'],
      },
      colors: {
        champagne: {
          50:  '#fdf8f3',
          100: '#f7ede0',
          200: '#f0e4d7',
          300: '#e2c9ad',
          400: '#d4b896',
          500: '#c9a47a',
          600: '#b8956a',
          700: '#9a7a52',
          800: '#7d6040',
          900: '#5e4830',
        },
        ivory: '#faf8f5',
        charcoal: '#2a2420',
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.3em',
      },
      animation: {
        'shimmer': 'shimmer 4s linear infinite',
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'fade-up': 'fadeInUp 0.7s ease forwards',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)',   opacity: '0.7' },
          '70%':  { transform: 'scale(1.4)', opacity: '0' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
