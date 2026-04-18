/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        'gold-light': '#E8C97A',
        'bg-darkest': '#111111',
        'bg-dark': '#1A1A1A',
        'bg-surface': '#242424',
        'bg-surface2': '#2E2E2E',
        'text-warm': '#F5F0E8',
        'text-muted': '#A8A090',
        whatsapp: '#25D366',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        bob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulse_ring: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        bob: 'bob 3s ease-in-out infinite',
        pulse_ring: 'pulse_ring 1.5s ease-out infinite',
      },
    },
  },
  plugins: [],
}
