/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Be Vietnam Pro', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        brand: {
          50: 'rgb(var(--brand-50) / <alpha-value>)',
          100: 'rgb(var(--brand-100) / <alpha-value>)',
          200: 'rgb(var(--brand-200) / <alpha-value>)',
          300: 'rgb(var(--brand-300) / <alpha-value>)',
          400: 'rgb(var(--brand-400) / <alpha-value>)',
          500: 'rgb(var(--brand-500) / <alpha-value>)',
          600: 'rgb(var(--brand-600) / <alpha-value>)',
          700: 'rgb(var(--brand-700) / <alpha-value>)',
          800: 'rgb(var(--brand-800) / <alpha-value>)',
          900: 'rgb(var(--brand-900) / <alpha-value>)'
        }
      },
      animation: {
        'status-pulse': 'statusPulse 2.2s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'robot-float': 'robotFloat 4.6s ease-in-out infinite',
        'robot-float-slow': 'robotFloat 5.6s ease-in-out infinite',
        'robot-float-delayed': 'robotFloat 5.1s ease-in-out 1.4s infinite',
        'shadow-breathe': 'shadowBreathe 4.6s ease-in-out infinite'
      },
      keyframes: {
        statusPulse: {
          '0%': { transform: 'scale(0.8)', opacity: '0.85' },
          '70%, 100%': { transform: 'scale(2)', opacity: '0' }
        },
        robotFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-11px) rotate(1.2deg)' }
        },
        shadowBreathe: {
          '0%, 100%': { transform: 'scaleX(1)', opacity: '0.55' },
          '50%': { transform: 'scaleX(0.76)', opacity: '0.28' }
        }
      }
    }
  },
  plugins: []
};
