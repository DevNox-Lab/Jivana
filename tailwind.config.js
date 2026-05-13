/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          50:  '#f0f7fb',
          100: '#dceaf3',
          200: '#b5d2e3',
          300: '#82b2cd',
          400: '#4d8eb3',
          500: '#2d7299',
          600: '#1f5a7d',
          700: '#194866',
          800: '#143952',
          900: '#0e2839',
          950: '#081826',
        },
        sand: {
          50:  '#fbf8f2',
          100: '#f5efe0',
          200: '#ecdfc1',
          300: '#dfc998',
          400: '#cfae6c',
          500: '#bf944a',
          600: '#a87b3a',
          700: '#866031',
          800: '#6c4d2c',
          900: '#594128',
        },
        sunset: {
          50:  '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        gold: {
          400: '#e7b455',
          500: '#d99b34',
          600: '#bd7f21',
        },
        charcoal: {
          50:  '#f4f5f7',
          100: '#e6e7eb',
          200: '#cccfd6',
          300: '#a4a9b5',
          400: '#737a8a',
          500: '#535a6b',
          600: '#3f4555',
          700: '#2f3441',
          800: '#21252e',
          900: '#14171d',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(20, 23, 29, 0.18)',
        'glow-gold': '0 10px 40px -12px rgba(217, 155, 52, 0.55)',
        'glow-ocean': '0 10px 40px -12px rgba(31, 90, 125, 0.55)',
      },
      backgroundImage: {
        'sea-gradient': 'linear-gradient(135deg, #0e2839 0%, #194866 45%, #2d7299 100%)',
        'sunset-gradient': 'linear-gradient(135deg, #f97316 0%, #e7b455 50%, #fbf8f2 100%)',
        'sand-gradient': 'linear-gradient(135deg, #f5efe0 0%, #ecdfc1 100%)',
        'horizon-gradient': 'linear-gradient(180deg, #0e2839 0%, #1f5a7d 45%, #e7b455 80%, #ffedd5 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
