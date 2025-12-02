/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],
  theme: {
    extend: {
      extend: {
      colors: {
        // Deep, rich base for luxury
        'luxury-bg': '#0f0f0f', // Near black
        'luxury-surface': '#1a1a1a',
        'luxury-text': '#f5f5f4',
        'luxury-muted': '#a8a8a5',

        // Gold — the signature luxury accent
        gold: {
          50: '#fdf6eb',
          100: '#fcecd7',
          200: '#f9dcb0',
          300: '#f6ca88',
          400: '#f3b860',
          500: '#f0a638', // Primary gold
          600: '#cc8d2f',
          700: '#a87426',
          800: '#845b1d',
          900: '#604214',
        },

        // Complementary: Soft ivory & charcoal
        ivory: {
          50: '#fdfcf9',
          100: '#faf8f4',
          200: '#f2efe9',
          300: '#e8e3db',
          400: '#dcd4c9',
          500: '#cfc5b8',
        },
        charcoal: {
          900: '#121212',
          800: '#1e1e1e',
          700: '#2d2d2d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['"Cormorant Garamond"', 'serif'], // Elegant serif
      },
      boxShadow: {
        'luxury-glow': '0 0 30px rgba(240, 166, 56, 0.15)',
        'luxury-card': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, rgba(15,15,15,1) 0%, rgba(26,26,26,1) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
    },
  plugins: [],
}
