/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#26372B',
        olive: '#303C2D',
        ink: '#1C2B22',
        ivory: '#F3EBDD',
        champagne: '#E6D8BD',
        gold: '#B69A60',
        goldMuted: '#A88A53',
        beige: '#D8C9AF',
        darkOlive: '#343A2B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', '"Segoe Script"', 'cursive'],
        caps: ['Cinzel', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', '"Cormorant Garamond"', 'serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
        widest3: '0.34em',
        widest4: '0.46em',
      },
      maxWidth: {
        card: '38rem',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        card: '0 40px 90px -30px rgba(12, 20, 15, 0.55), 0 12px 30px -18px rgba(12, 20, 15, 0.4)',
        envelope: '0 50px 90px -40px rgba(5, 10, 7, 0.85), 0 18px 40px -22px rgba(5, 10, 7, 0.6)',
        seal: '0 8px 18px -6px rgba(20, 12, 4, 0.55)',
      },
      keyframes: {
        drift: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-10px,0)' },
          '100%': { transform: 'translate3d(0,0,0)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-1.2deg)' },
          '50%': { transform: 'rotate(1.2deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        drift: 'drift 9s ease-in-out infinite',
        sway: 'sway 11s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
