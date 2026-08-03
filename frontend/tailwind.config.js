/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        base:    '#0A0A0F',
        surface: '#13131A',
        raised:  '#1C1C26',
        hover:   '#252532',
        border:  '#2D2D3E',
        'border-light': '#3A3A50',
        flame:   '#F97316',
        'flame-dark':  '#EA6B0C',
        'flame-light': '#FB923C',
        amber:   '#F59E0B',
        ember:   '#DC2626',
      },
      animation: {
        'fade-in':    'fadeIn .3s ease',
        'slide-in':   'slideIn .3s ease',
        'pulse-slow': 'pulse 3s infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 },                    to: { opacity: 1 } },
        slideIn: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}
