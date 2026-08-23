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
          950: '#071426',
          900: '#0A1B31',
          800: '#102846',
          700: '#173B68',
        },
        sterling: {
          blue: {
            600: '#1769C2',
            500: '#2385E8',
            400: '#4AA3FF',
          },
          silver: {
            500: '#9CA8B5',
            300: '#CBD3DC',
            200: '#E4E8ED',
          },
          surface: '#F7F9FC',
          'surface-2': '#EEF2F6',
          text: '#0B1728',
          'text-muted': '#5C6877',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        'tight-eyebrow': '0.16em',
      },
      boxShadow: {
        'premium': '0 14px 40px rgba(7, 20, 38, 0.08)',
        'card': '0 10px 30px rgba(7, 20, 38, 0.05)',
        'card-hover': '0 20px 50px rgba(7, 20, 38, 0.09)',
        'elevated': '0 25px 60px -15px rgba(7, 20, 38, 0.12)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
