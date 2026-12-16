/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        brand: {
          50: '#ECFDF7',
          100: '#D1FAE8',
          200: '#A7F3D4',
          300: '#6EE7BC',
          400: '#34D399',
          500: '#10B981',
          600: '#087F68',
          700: '#066553',
          800: '#0A4F42',
          900: '#173A32'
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
