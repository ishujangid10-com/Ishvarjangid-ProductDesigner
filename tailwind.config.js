/** @type {import('tailwindcss').Config} */
export default {
  content: { relative: true, files: ['./index.html', './src/**/*.{js,jsx}'] },
  theme: {
    extend: {
      colors: {
        ink: '#171717',
        paper: '#F8F8F6',
        line: '#EAEAE6',
        muted: '#6B6B6B',
        accent: { DEFAULT: '#5457FF', soft: '#EEEEFF', deep: '#3437D9' },
      },
      fontFamily: {
        sans: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"General Sans"', 'Satoshi', 'Inter', 'sans-serif'],
      },
      letterSpacing: { tightest: '-0.045em' },
      boxShadow: {
        soft: '0 1px 2px rgba(23,23,23,.04), 0 8px 24px -8px rgba(23,23,23,.08)',
        lift: '0 2px 4px rgba(23,23,23,.04), 0 24px 60px -20px rgba(23,23,23,.18)',
        device: '0 40px 80px -30px rgba(23,23,23,.35), 0 0 0 1px rgba(23,23,23,.06)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        gradient: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        scrolldot: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '80%': { transform: 'translateY(14px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        gradient: 'gradient 8s ease infinite',
        scrolldot: 'scrolldot 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
