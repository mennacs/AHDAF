/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#28356B',
        teal: '#2FA7A0',
        yellow: '#F6C453',
        coral: '#F47C6C',
        cream: '#FFF9F0',
        lavender: '#EEEAFE',
        ink: '#20243A',
        muted: '#6B7280',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        btn: '14px',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(40, 53, 107, 0.08)',
        lift: '0 12px 40px rgba(40, 53, 107, 0.12)',
      },
    },
  },
  plugins: [],
};
