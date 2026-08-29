/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6B46C1',
          magenta: '#C026D3',
          pink: '#EC4899',
          lightPink: '#FDF2F8',
          blue: '#2563EB',
          lightBlue: '#EFF6FF',
          darkBlue: '#1E1B4B',
          teal: '#0D9488',
          lightTeal: '#F0FDFA',
          yellow: '#F59E0B',
          orange: '#F97316',
          slate: '#0F172A',
          muted: '#64748B',
          bgLight: '#FAFAFC',
          cardBorder: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 12px 30px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.04)',
        'active-card': '0 10px 25px -3px rgba(192, 38, 211, 0.12), 0 4px 10px -2px rgba(107, 70, 193, 0.08)',
        'cta': '0 10px 25px -3px rgba(249, 115, 22, 0.35)',
      }
    },
  },
  plugins: [],
};
