/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          deep: '#006C35',
          action: '#0B8A4B',
        },
        neutral: {
          bg: '#F5F7FA',
          card: '#FFFFFF',
          text: '#1F2937',
          secondary: '#6B7280',
          border: '#E5E7EB',
        },
        status: {
          approved: '#16A34A',
          rejected: '#DC2626',
          referred: '#D97706',
          pending: '#6B7280',
        },
        accent: {
          gold: '#C9A227',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}
